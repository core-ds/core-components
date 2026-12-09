/**
 * @type {import('postcss').PluginCreator}
 */
const postcssMixinToRoot = () => ({
    postcssPlugin: 'postcss-mixin-to-root',
    Once(root, { Rule }) {
        root.walkAtRules('define-mixin', (atRule) => {
            atRule.replaceWith(
                new Rule({ selector: ':root', raws: atRule.raws, nodes: atRule.nodes }),
            );
        });
    },
});

postcssMixinToRoot.postcss = true;

module.exports = postcssMixinToRoot;
