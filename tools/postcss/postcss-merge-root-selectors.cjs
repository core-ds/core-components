/**
 * @type {import('postcss').PluginCreator}
 */
const postcssMergeRootSelectors = () => ({
    postcssPlugin: 'postcss-merge-root-selectors',
    OnceExit: (root) => {
        /**
         * @type {import('postcss').Rule | undefined}
         */
        let first;

        root.walkRules(':root', (rule) => {
            if (!first) {
                first = rule;

                return;
            }

            first.append(...rule.nodes);
            rule.remove();
        });
    },
});

postcssMergeRootSelectors.postcss = true;

module.exports = postcssMergeRootSelectors;
