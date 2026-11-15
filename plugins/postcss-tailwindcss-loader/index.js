/**
 * 把 Tailwind CSS v4 接进 Docusaurus 的 PostCSS 管线。
 * 与 docs.inectar.cn 的做法一致：本地插件 + configurePostCss。
 */
module.exports = function tailwindcssLoader() {
  return {
    name: 'postcss-tailwindcss-loader',
    configurePostCss(postcssOptions) {
      postcssOptions.plugins.push(require('@tailwindcss/postcss'));
      return postcssOptions;
    },
  };
};
