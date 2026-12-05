/**
 * @type {import('postcss').PluginCreator<{ store?: Set<string>, declared?: boolean, used?: boolean }>}
 */
const postcssCollectCustomProperties = (options = {}) => ({
    postcssPlugin: 'postcss-collect-custom-properties',
    Declaration: (decl) => {
        // is based on https://github.com/csstools/postcss-export-custom-variables/blob/ce15caa33e52cca56b0b95cebfc9f32f3a8e6923/index.js#L8
        const customPropertyPattern = '--[_a-zA-Z]+[_a-zA-Z0-9-]*';

        if (
            options.declared &&
            new RegExp(String.raw`^${customPropertyPattern}$`).test(decl.prop)
        ) {
            options.store.add(decl.prop);
        }

        if (options.used) {
            for (const [, customProperty] of decl.value.matchAll(
                new RegExp(String.raw`var\(\s*(${customPropertyPattern})(\s*,\s*.+?)?\s*\)`, 'g'),
            )) {
                options.store?.add(customProperty);
            }
        }
    },
});

postcssCollectCustomProperties.postcss = true;

module.exports = postcssCollectCustomProperties;
