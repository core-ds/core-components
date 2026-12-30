import { toPlatformPath } from '@actions/core';
import handlebars from 'handlebars';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import postcssColorMod from 'postcss-color-mod-function';
import postcssImport from 'postcss-import';
import postcssMixins from 'postcss-mixins';
import { glob } from 'tinyglobby';

import postcssMixinToRoot from '../tools/postcss/postcss-mixin-to-root.cjs';
import { resolveInternal } from '../tools/resolve-internal.cjs';

import { buildExtendedDark } from './build-extended-dark.cjs';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const renderStyles = handlebars.compile(
    await fs.readFile(path.join(dirname, 'templates/css-styles-module.hbs'), { encoding: 'utf8' }),
    { noEscape: true },
);

/**
 * @type {import('postcss').PluginCreator<{ files?: string[] }>}
 */
const postcssAddImports = ({ files = [] } = {}) => ({
    postcssPlugin: 'postcss-add-imports',
    Once(root, { AtRule }) {
        root.prepend(
            files.map((filePath) => new AtRule({ name: 'import', params: `'${filePath}'` })),
        );
    },
});

postcssAddImports.postcss = true;

/**
 * @param {string} cssFile
 * @returns {Promise<string>}
 */
const processComponentTheme = async (cssFile) => {
    const colors = await glob('src/colors-*.css', {
        ignore: ['**/*-indigo.css'],
        cwd: resolveInternal('@alfalab/core-components-vars'),
        absolute: true,
    });

    const content = await fs.readFile(cssFile, { encoding: 'utf8' });

    const result = await postcss([
        postcssImport({}),
        postcssColorMod({
            unresolved: 'throw',
            importFrom: colors,
        }),
        postcssMixinToRoot(),
    ]).process(content, { from: cssFile });

    return result.css;
};

/**
 * @param {string} cssFile
 * @returns {Promise<string>}
 */
const processRootTheme = async (cssFile) => {
    const getImports = () => {
        if (cssFile.endsWith('dark.css')) {
            return [];
        }

        /**
         * В каждый файл с темой необходимо импортировать переменные
         * Это необходимо, так как некоторые проекты используют arui-scripts, который под капотом использует postcss-custom-properties
         * 'postcss-custom-properties' - заменяет переменные значениями, что без дублирования импортов переменных будет приводить к потере значений
         */
        return ['@alfalab/core-components-vars/src/index.css'];
    };

    const content = await fs.readFile(cssFile, { encoding: 'utf8' });

    const result = await postcss([
        // добавляем импорты переменных
        postcssAddImports({ files: getImports() }),
        // меняем миксин на :root
        postcssMixinToRoot(),
        postcssImport(),
        postcssMixins(),
        postcssColorMod({ unresolved: 'throw' }),
    ]).process(content, { from: cssFile });

    return result.css;
};

async function main() {
    // Переходим в папку с мисинами и парсим темы
    const themes = await glob('src/mixins/*.css');

    for (const themeFile of themes) {
        const { name: themeName } = path.parse(themeFile);
        // Извлекаем переменные из файлов с миксинами и генерируем css-файлы, записывая переменные в :root
        const cssFiles = await glob(`src/mixins/*/${themeName}.css`);

        for (const cssFile of cssFiles) {
            const componentName = path.basename(path.dirname(cssFile));

            await fs.mkdir(toPlatformPath(`dist/${componentName}`), { recursive: true });

            const content = await processComponentTheme(cssFile);

            await fs.writeFile(toPlatformPath(`dist/${componentName}/${themeName}.css`), content, {
                encoding: 'utf8',
            });
        }

        const content = await processRootTheme(themeFile);

        await fs.writeFile(toPlatformPath(`dist/${themeName}.css`), content, { encoding: 'utf8' });
        await fs.writeFile(
            toPlatformPath(`src/${themeName}.ts`),
            renderStyles({ styles: content }),
            { encoding: 'utf8' },
        );
    }

    const result = await buildExtendedDark(toPlatformPath('src/extended-dark.css'));

    await fs.writeFile(toPlatformPath('dist/extended-dark.css'), result.css, { encoding: 'utf8' });
}

await main();
