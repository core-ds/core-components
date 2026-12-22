const { toPlatformPath } = require('@actions/core');
const { getPackages } = require('../tools/monorepo.cjs');
const { buildExtendedDark } = require('./build-extended-dark.cjs');
const path = require('node:path');

test(
    buildExtendedDark.name,
    async () => {
        const themes = getPackages().packages.find(
            ({ packageJson: { name } }) => name === '@alfalab/core-components-themes',
        );

        expect(themes).not.toBeUndefined();

        const result = await buildExtendedDark(
            path.resolve(themes.dir, toPlatformPath('./src/extended-dark.css')),
        );

        expect(result.css).toMatchSnapshot();
    },
    30000,
);
