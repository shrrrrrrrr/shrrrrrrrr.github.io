'use strict';

/**
 * 让 ```mermaid 代码块正常渲染成流程图。
 *
 * Hexo 的 before_post_render 过滤器会先把所有围栏代码块交给 highlight.js 处理，
 * 所以 mermaid 代码块到主题手里时已经变成了普通代码块。
 * 这里用更高优先级（数字越小越先执行）把它换写成主题自带的 mermaid 标签。
 */
hexo.extend.filter.register(
  'before_post_render',
  function (data) {
    if (!data.content || !data.content.includes('mermaid')) return data;

    data.content = data.content.replace(
      /^([ \t]*)```mermaid[^\n]*\r?\n([\s\S]*?)^\1```[ \t]*$/gm,
      (match, indent, body) => `{% mermaid %}\n${body.trimEnd()}\n{% endmermaid %}`
    );

    return data;
  },
  1
);
