'use strict';

// 把 marked 输出的 <pre><code class="lang"> 包成样张里的代码框：
// 深色底、左上角语言标签、3px 边框 + 6px 硬投影。
hexo.extend.filter.register('after_post_render', function (data) {
  if (!data || !data.content) return data;

  data.content = data.content.replace(
    /<pre><code(?: class="([^"]*)")?>([\s\S]*?)<\/code><\/pre>/g,
    function (match, cls, code) {
      const lang = (cls || '').trim().split(/\s+/)[0] || '';
      const label = lang ? '<span class="lang">' + lang + '</span>' : '';
      return '<div class="code">' + label + '<pre><code>' + code + '</code></pre></div>';
    }
  );

  return data;
});
