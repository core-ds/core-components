const path = require('node:path');
const { toPlatformPath } = require('@actions/core');

const { readPackagesFileSync } = require('./read-packages-file.cjs');

const BUILD_IGNORED_PACKAGES = readPackagesFileSync(
    path.resolve(__dirname, toPlatformPath('./.build-ignored-packages')),
);

const CSS_PACKAGES = readPackagesFileSync(
    path.resolve(__dirname, toPlatformPath('./.css-packages')),
);

const INTERNAL_PACKAGES = readPackagesFileSync(
    path.resolve(__dirname, toPlatformPath('./.internal-packages')),
);

module.exports = { BUILD_IGNORED_PACKAGES, CSS_PACKAGES, INTERNAL_PACKAGES };
