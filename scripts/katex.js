'use strict';

/**
 * 让 Hexo 的 marked 渲染器支持 KaTeX。
 *
 * 使用 marked-katex-extension 在 Markdown 解析阶段就把 $...$ / $$...$$ 渲染成 HTML，
 * 这样公式里的反斜杠（如 \, \frac \sum_{i=1}^{n}）不会被 Markdown 的转义规则吃掉。
 * 相关样式与字体放在 source/css/katex/ 下，无需外网 CDN。
 */
const katexExtension = require('marked-katex-extension');

hexo.extend.filter.register('marked:use', function (markedUse) {
  markedUse(
    katexExtension({
      throwOnError: false,
      nonStandard: true, // 允许中文紧邻 $...$ 时也能识别
      output: 'htmlAndMathml'
    })
  );
});
