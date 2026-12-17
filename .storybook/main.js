const path = require('node:path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { patchWebpackConfig } = require('storybook-addon-live-examples/dist/cjs/utils');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const { NormalModuleReplacementPlugin } = require('webpack');
const postcssConfig = require('../postcss.config');
const postcssImport = require('postcss-import');
const loadCss = require('postcss-import/lib/load-content');
const { getPackages } = require('../tools/monorepo.cjs');
const { isSamePath } = require('../tools/path.cjs');
const { resolveInternal } = require('../tools/resolve-internal.cjs');
const { readPackagesFileSync } = require('../tools/read-packages-file.cjs');
const { existsSync } = require('node:fs');
const { createWebpackPlugin, createManagerEnv } = require('../tools/env-manager.mjs');

const INTERNAL_PACKAGES = readPackagesFileSync(
    path.resolve(__dirname, '../tools/.internal-packages'),
);
const CSS_MODULE_REGEXP = /\.module\.css$/;
const CSS_REGEXP = /\.css$/;

const { packages } = getPackages();

// imported in `./preview.js` once
const CSS_VARS_ENRTYPOINTS = [
    '@alfalab/core-components-vars/src/index.css',
    '@alfalab/core-components-vars/src/colors-decorative.css',
    '@alfalab/core-components-vars/src/colors-monochrome.css',
];

const cssFiles = CSS_VARS_ENRTYPOINTS.map((p) => resolveInternal(p, false));

const storybookAddonLiveExamples = resolveInternal('storybook-addon-live-examples');

const addDirsForTranspile = (config) => {
    config.module.rules.forEach((rule) => {
        if (rule.oneOf) {
            rule.oneOf.forEach((nestedRule) => {
                if (
                    nestedRule.loader &&
                    nestedRule.test.test('.tsx') &&
                    nestedRule.loader.includes('babel-loader')
                ) {
                    nestedRule.include = [...nestedRule.include, ...packages.map(({ dir }) => dir)];
                }
            });
        }
    });
};

function modifyCssRules(config) {
    const group = config.module.rules.find((rule) => rule.oneOf !== undefined);
    const cssRuleIndex = group.oneOf.findIndex(
        (rule) => rule.test.toString() === CSS_REGEXP.toString(),
    );
    const cssModuleRuleIndex = group.oneOf.findIndex(
        (rule) => rule.test.toString() === CSS_MODULE_REGEXP.toString(),
    );

    group.oneOf[cssRuleIndex] = {
        test: CSS_REGEXP,
        exclude: CSS_MODULE_REGEXP,
        use: [
            {
                loader: MiniCssExtractPlugin.loader,
            },
            {
                loader: 'css-loader',
                options: {
                    importLoaders: 1,
                    sourceMap: true,
                },
            },
            'postcss-loader',
        ],
    };
    group.oneOf[cssModuleRuleIndex] = {
        test: CSS_MODULE_REGEXP,
        use: [
            {
                loader: MiniCssExtractPlugin.loader,
            },
            {
                loader: 'css-loader',
                options: {
                    modules: {
                        namedExport: false,
                        exportLocalsConvention: 'as-is',
                        localIdentName: '[local]_[hash:base64:5]',
                    },
                    importLoaders: 1,
                    sourceMap: true,
                },
            },
            {
                loader: 'postcss-loader',
                options: {
                    postcssOptions: {
                        config: process.env.BUILD_STORYBOOK_FROM_DIST === 'true',
                        plugins: postcssConfig.plugins.map((plugin) =>
                            plugin.postcssPlugin === 'postcss-import'
                                ? postcssImport({
                                      warnOnEmpty: false,
                                      load: (filename) =>
                                          cssFiles.some((file) => isSamePath(file, filename))
                                              ? ''
                                              : loadCss(filename),
                                  })
                                : plugin,
                        ),
                    },
                },
            },
        ],
    };
}

function disableReactRefreshOverlay(config) {
    const reactRefreshPlugin = config.plugins.find(
        (p) => p.constructor.name === 'ReactRefreshPlugin',
    );

    if (reactRefreshPlugin?.options?.overlay) {
        reactRefreshPlugin.options.overlay = false;
    }
}

/**
 * @type {import('@storybook/react-webpack5').StorybookConfig}
 */
module.exports = {
    // env прокидывает переменные в оба бандла Storybook: preview (iframe) и manager.
    // DefinePlugin из createWebpackPlugin работает только в preview-бандле (через webpackFinal),
    // поэтому переменные, нужные в manager.js, выносятся сюда отдельно.
    env: createManagerEnv,
    stories: [
        '../packages/**/*.docs.@(ts|md)x',
        '../packages/**/*.stories.@(ts|md)x',
        '../docs/**/*.stories.@(ts|md)x',
    ],
    addons: [
        '@storybook/addon-knobs',
        '@storybook/addon-a11y',
        {
            name: '@storybook/addon-docs',
            options: {
                transcludeMarkdown: true,
            },
        },
        'storybook-addon-live-examples',
        '@storybook/preset-create-react-app',
        './addons/theme-switcher',
        './addons/mode-switcher',
    ],
    framework: {
        name: '@storybook/react-webpack5',
        options: {
            builder: {
                useSWC: true,
            },
        },
    },
    docs: {
        autodocs: false,
        defaultName: 'Docs',
    },
    typescript: {
        reactDocgenTypescriptOptions: {
            // needs to resolve typescript paths correctly
            tsconfigPath: path.resolve(__dirname, '..', 'tsconfig.react-docgen-typescript.json'),
            // see https://github.com/styleguidist/react-docgen-typescript/blob/e1f8f5fe45e18c5c82761d335d6f11660858dc7a/README.md?plain=1#L111
            propFilter: (prop) => {
                if (prop.declarations !== undefined && prop.declarations.length > 0) {
                    const hasPropAdditionalDescription = prop.declarations.find((declaration) => {
                        return !declaration.fileName.includes('node_modules');
                    });

                    return Boolean(hasPropAdditionalDescription);
                }

                return true;
            },
        },
    },
    staticDirs: ['./public'],
    webpackFinal: async (config, { configType: mode }) => {
        addDirsForTranspile(config);
        patchWebpackConfig(config);
        modifyCssRules(config);
        disableReactRefreshOverlay(config);

        config.devtool = mode === 'PRODUCTION' ? false : 'eval-cheap-module-source-map';

        config.resolve = {
            fallback: {
                ...config.resolve.fallback,
                querystring: require.resolve('querystring-es3'),
            },
            plugins: config.resolve.plugins,
            alias: {
                ...config.resolve.alias,
                storybook: path.resolve(__dirname),
            },
            extensions: ['.js', '.jsx', '.ts', '.tsx'],
        };

        config.optimization = {
            ...config.optimization,
            usedExports: true,
            splitChunks: {
                cacheGroups: {
                    //Собираем единственный main.css
                    main: {
                        name: 'main',
                        type: 'css/mini-extract',
                        chunks: 'all',
                        enforce: true,
                    },
                },
            },
        };

        // Выпиливаем ненужные плагины.
        config.plugins = config.plugins.filter((plugin) => {
            return !['ESLintWebpackPlugin', 'MiniCssExtractPlugin'].includes(
                plugin.constructor.name,
            );
        });

        config.plugins.unshift(
            new NormalModuleReplacementPlugin(/^@alfalab\/core-components[-\/]/, function (
                resource,
            ) {
                // monkey patching `storybook-addon-live-examples`
                if (resource.contextInfo.issuer.startsWith(storybookAddonLiveExamples)) {
                    const entryPoint = resource.request.replace(
                        /^@alfalab\/core-components[-/]/,
                        '',
                    );
                    const adapterPath = path.resolve(__dirname, 'components/adapters', entryPoint);

                    if (existsSync(adapterPath)) {
                        resource.request = adapterPath;

                        if (resource.createData) {
                            resource.createData.request = resource.request;
                        }

                        return;
                    }
                }

                if (
                    resource.request === '@alfalab/core-components/package.json' ||
                    CSS_VARS_ENRTYPOINTS.includes(resource.request)
                ) {
                    return;
                }

                resource.request = resource.request.replace(
                    /^@alfalab\/core-components[-/]([^/]+)\/?(.*)/,
                    (_, componentName, entrypoint) => {
                        const pkgName = `@alfalab/core-components-${componentName}`;
                        const pkg = packages.find(({ packageJson: { name } }) => name === pkgName);

                        if (
                            process.env.BUILD_STORYBOOK_FROM_DIST === 'true' &&
                            !INTERNAL_PACKAGES.includes(pkgName)
                        ) {
                            return path.join(
                                pkg.dir,
                                'dist',
                                entrypoint.startsWith('modern') ? '' : 'modern',
                                entrypoint,
                            );
                        }

                        return path.join(pkg.dir, 'src', entrypoint);
                    },
                );

                if (resource.createData) {
                    resource.createData.request = resource.request;
                }
            }),
        );

        config.plugins.push(
            new MiniCssExtractPlugin({
                ignoreOrder: true,
            }),
            new CssMinimizerPlugin({
                minimizerOptions: {
                    preset: () => ({
                        plugins: [
                            require('postcss-discard-duplicates'),
                            // Минифицируем css для prod сторибука.
                            ...(process.env.BUILD_STORYBOOK_FROM_DIST === 'true'
                                ? require('cssnano-preset-default')().plugins
                                : []),
                        ],
                    }),
                },
            }),
            createWebpackPlugin(mode),
        );
        return config;
    },
};
