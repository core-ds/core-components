/**
 * @type {import('postcss').PluginCreator}
 */
const postcssRemoveComment = () => ({
    postcssPlugin: 'postcss-remove-comment',
    OnceExit: (root) => {
        root.walkComments((comment) => {
            comment.remove();
        });
    },
});

postcssRemoveComment.postcss = true;

module.exports = postcssRemoveComment;
