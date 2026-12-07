import { Marked } from 'marked';
import { markedHighlight } from 'marked-highlight';
import katexExtension from 'marked-katex-extension';
import hljs from 'highlight.js/lib/common';

let instance;

function getMarked() {
  if (!instance) {
    instance = new Marked(
      markedHighlight({
        langPrefix: 'hljs language-',
        highlight(code, lang) {
          const language = lang && hljs.getLanguage(lang) ? lang : 'plaintext';
          return hljs.highlight(code, { language }).value;
        }
      }),
      katexExtension({ throwOnError: false, nonStandard: true })
    );
    instance.setOptions({ gfm: true, breaks: true });
  }
  return instance;
}

export function renderMarkdown(md) {
  return getMarked().parse(md || '');
}

export function toDateString(value) {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return String(value).slice(0, 10);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
