'use strict';

const { tocObj, stripHTML, unescapeHTML } = require('hexo-util');

// 目录：只收 h2 / h3，跳过没有 id 的标题
hexo.extend.helper.register('toc_of', function (content) {
  if (!content) return [];
  return tocObj(content, { min_depth: 2, max_depth: 3 }).filter(function (item) {
    return Boolean(item.id) && Boolean(item.text);
  });
});

// 文章摘要：优先用 front matter 的 description，其次 <!-- more --> 之前的部分，
// 再次取正文第一段。去标签、解 HTML 实体、压空白后截断。
hexo.extend.helper.register('excerpt_of', function (post, max) {
  const limit = max || 120;
  let text = post.description || '';

  if (!text && post.excerpt) text = post.excerpt;

  if (!text && post.content) {
    const m = post.content.match(/<p>([\s\S]*?)<\/p>/);
    text = m ? m[1] : post.content;
  }

  text = unescapeHTML(stripHTML(text)).replace(/\s+/g, ' ').trim();
  if (text.length > limit) text = text.slice(0, limit) + '…';
  return text;
});
