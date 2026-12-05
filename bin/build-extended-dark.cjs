/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('node:fs/promises');
const { pipeline } = require('node:stream/promises');
const postcss = require('postcss');
const postcssFor = require('postcss-for');
const postcssImport = require('postcss-import');
const postcssMixins = require('postcss-mixins');
const slash = require('slash');
const { glob } = require('tinyglobby');
const { getPackages, monorepoRoot } = require('../tools/monorepo.cjs');
const postcssCollectCustomProperties = require('../tools/postcss/postcss-collect-custom-properties.cjs');
const postcssEach = require('../tools/postcss/postcss-each.cjs');
const postcssRemoveComment = require('../tools/postcss/postcss-remove-comment.cjs');
const postcssMergeRootSelectors = require('../tools/postcss/postcss-merge-root-selectors.cjs');
const {
    BUILD_IGNORED_PACKAGES,
    CSS_PACKAGES,
    INTERNAL_PACKAGES,
} = require('../tools/x-packages.cjs');

/**
 * @type {import('postcss').PluginCreator<{ store?: Set<string> }>}
 */
const extendDark = ({ store } = {}) => ({
    postcssPlugin: 'extend-dark',
    OnceExit: (root, helpers) => {
        if (store) {
            store.forEach((value) => {
                if (/^--color-light/.test(value)) {
                    root.walkDecls(value, () => {
                        store.delete(value);
                    });
                } else {
                    store.delete(value);
                }
            });

            root.append(
                helpers.rule({
                    selector: ':root',
                    nodes: [...store].map((value) =>
                        helpers.decl({
                            prop: value,
                            // --color-light-decorative-fuchsia-hover -> --color-dark-decorative-fuchsia-hover
                            value: `var(${value.replace(/^(--color)-light-(.*)$/, '$1-dark-$2')})`,
                        }),
                    ),
                }),
            );
        } else {
            root.warn(helpers.result, 'Store is not provided');
        }
    },
});

extendDark.postcss = true;

/**
 * @param {string} src
 * @returns {Promise<import('postcss').Result>}
 */
async function buildExtendedDark(src) {
    const store = await pipeline(
        getPackages().packages,
        async function* filter(packagesSource) {
            for await (const pkg of packagesSource) {
                const {
                    packageJson: { name },
                } = pkg;

                if (
                    BUILD_IGNORED_PACKAGES.includes(name) ||
                    CSS_PACKAGES.includes(name) ||
                    INTERNAL_PACKAGES.includes(name)
                ) {
                    // eslint-disable-next-line no-continue
                    continue;
                }

                yield pkg;
            }
        },
        async function* map(metaSource) {
            for await (const { relativeDir } of metaSource) {
                yield `${slash.default(relativeDir).replace(/\/$/, '')}/src/**/*.css`;
            }
        },
        async function* match(patternsSource) {
            for await (const pattern of patternsSource) {
                yield* await glob(pattern, {
                    ignore: ['**/docs/**'],
                    cwd: monorepoRoot,
                    absolute: true,
                });
            }
        },
        async (filesSource) => {
            /**
             * @type {Set<string>}
             */
            const result = new Set();

            for await (const file of filesSource) {
                const content = await fs.readFile(file, { encoding: 'utf8' });

                await postcss([
                    postcssImport(),
                    postcssFor(),
                    postcssEach(),
                    postcssMixins(),
                    postcssCollectCustomProperties({ store: result, used: true }),
                ]).process(content, { from: file });
            }

            return result;
        },
    );
    const content = await fs.readFile(src, { encoding: 'utf8' });

    return postcss([
        postcssImport(),
        postcssFor(),
        postcssEach(),
        postcssMixins(),
        extendDark({ store }),
        postcssMergeRootSelectors(),
        postcssRemoveComment(),
    ]).process(content, { from: src });
}

module.exports = { buildExtendedDark };
