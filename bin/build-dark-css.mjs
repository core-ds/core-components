import { toPlatformPath } from '@actions/core';
import { purgeCSSPlugin } from '@fullhuman/postcss-purgecss';
import fse from 'fs-extra';
import handlebars from 'handlebars';
import fs from 'node:fs/promises';
import path from 'node:path';
import postcss from 'postcss';
import postcssFor from 'postcss-for';
import postcssImport from 'postcss-import';
import postcssMixins from 'postcss-mixins';

import postcssCollectCustomProperties from '../tools/postcss/postcss-collect-custom-properties.cjs';
import postcssEach from '../tools/postcss/postcss-each.cjs';
import postcssMergeRootSelectors from '../tools/postcss/postcss-merge-root-selectors.cjs';
import postcssMixinToRoot from '../tools/postcss/postcss-mixin-to-root.cjs';
import postcssRemoveComment from '../tools/postcss/postcss-remove-comment.cjs';

const { dirname } = import.meta;

const renderStyles = handlebars.compile(
    await fs.readFile(path.join(dirname, toPlatformPath('templates/css-styles-module.hbs')), {
        encoding: 'utf8',
    }),
    { noEscape: true },
);

async function main() {
    const file = toPlatformPath('src/dark.css');
    const content = await fs.readFile(file, { encoding: 'utf8' });
    /**
     * @type {Set<string>}
     */
    const whitelist = new Set();

    await postcss([
        postcssCollectCustomProperties({ store: whitelist, declared: true, used: true }),
    ]).process(content, { from: file });

    const { css } = await postcss([
        postcssMixinToRoot(),
        postcssImport(),
        postcssFor(),
        postcssEach(),
        postcssMixins(),
        purgeCSSPlugin({
            variables: true,
            safelist: { variables: Array.from(whitelist) },
        }),
        postcssMergeRootSelectors(),
        postcssRemoveComment(),
    ]).process(content, { from: file });

    await fs.writeFile(toPlatformPath('src/dark.ts'), renderStyles({ styles: css }), {
        encoding: 'utf8',
    });
    await fse.ensureDir('dist');
    await fs.writeFile(toPlatformPath('dist/dark.css'), css, { encoding: 'utf8' });
}

await main();
