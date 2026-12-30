const { getPackagesSync } = require('@manypkg/get-packages');
const path = require('node:path');

const monorepoRoot = path.resolve(__dirname, '..');

function getPackages() {
    return getPackagesSync(monorepoRoot);
}

module.exports = { getPackages, monorepoRoot };
