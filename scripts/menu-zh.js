// Hexo 会把主题默认配置与 _config.landscape.yml 深度合并，菜单是对象，
// 直接在 _config.landscape.yml 里加中文项会和默认的 Home/Archives 并存。
// 所以这里在生成前整体替换菜单，保证导航只显示中文。
hexo.extend.filter.register('before_generate', function () {
  hexo.theme.config.menu = { '首页': '/', '归档': '/archives' };
});
