'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { renderMarkdown } from '../../lib/markdown';

const OWNER = 'shrrrrrrrr';
const REPO = 'shrrrrrrrr.github.io';
const BRANCH = 'main';

const CATEGORIES = ['未分类', '计算机技术', '课程学习', '项目实践', '读书笔记', '生活随笔'];

function todayLocal() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseFrontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: text };

  const data = {};
  let key = null;
  for (const raw of m[1].split(/\r?\n/)) {
    const li = raw.match(/^\s*-\s+(.*)$/);
    if (li && key) {
      if (!Array.isArray(data[key])) data[key] = [];
      data[key].push(li[1].trim().replace(/^["']|["']$/g, ''));
      continue;
    }
    const kv = raw.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) {
      key = kv[1];
      const v = kv[2].trim();
      data[key] = v.replace(/^["']|["']$/g, '');
    }
  }
  return { data, body: text.slice(m[0].length) };
}

function buildMarkdown(f) {
  const lines = ['---', `title: "${f.title.replace(/"/g, '\\"')}"`, `date: ${f.date.replace('T', ' ')}`, `slug: ${f.slug}`];
  if (f.category) lines.push(`category: ${f.category}`);
  if (f.tags.length) {
    lines.push('tags:');
    f.tags.forEach((t) => lines.push(`  - ${t}`));
  }
  if (f.summary) lines.push(`summary: "${f.summary.replace(/"/g, '\\"')}"`);
  if (f.cover) lines.push(`cover: ${f.cover}`);
  if (f.hidden) lines.push('hidden: true');
  lines.push('---', '');
  return lines.join('\n') + f.content;
}

function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

async function putFile(token, path, base64, message) {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${path}?ref=${BRANCH}`;
  const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' };

  let sha;
  const head = await fetch(url, { headers });
  if (head.ok) {
    const json = await head.json();
    sha = json.sha;
  }

  const res = await fetch(url, {
    method: 'PUT',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, content: base64, sha, branch: BRANCH })
  });
  if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 160)}`);
}

async function compressImage(file, maxSide = 1600, quality = 0.82) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', quality);
}

export default function WritePage() {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [category, setCategory] = useState('未分类');
  const [date, setDate] = useState(todayLocal());
  const [hidden, setHidden] = useState(false);
  const [cover, setCover] = useState('');
  const [images, setImages] = useState([]);
  const [preview, setPreview] = useState(false);
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);

  const mdRef = useRef(null);
  const coverInput = useRef(null);
  const imageInput = useRef(null);
  const importInput = useRef(null);

  useEffect(() => {
    const draft = localStorage.getItem('draft');
    if (draft) {
      try {
        const d = JSON.parse(draft);
        setTitle(d.title || '');
        setSlug(d.slug || '');
        setContent(d.content || '');
        setSummary(d.summary || '');
        setTags(d.tags || []);
        setCategory(d.category || '未分类');
        setHidden(Boolean(d.hidden));
      } catch {
        /* ignore */
      }
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      localStorage.setItem(
        'draft',
        JSON.stringify({ title, slug, content, summary, tags, category, hidden })
      );
    }, 400);
    return () => clearTimeout(id);
  }, [title, slug, content, summary, tags, category, hidden]);

  const previewContent = useMemo(() => {
    let text = content;
    images.forEach((img) => {
      text = text.split(`__UPLOAD__${img.name}`).join(img.dataUrl);
    });
    return text;
  }, [content, images]);

  const html = useMemo(() => renderMarkdown(previewContent), [previewContent]);

  const finalSlug = slug.trim() || slugify(title) || `post-${date.slice(0, 10)}`;

  const addTag = () => {
    const v = tagInput.trim();
    if (!v) return;
    if (!tags.includes(v)) setTags([...tags, v]);
    setTagInput('');
  };

  const onImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const { data, body } = parseFrontMatter(text);
    setTitle(data.title || file.name.replace(/\.md$/, ''));
    setSlug(data.slug || '');
    setContent(body);
    setSummary(data.summary || '');
    setCategory(data.category || '未分类');
    setCover(data.cover || '');
    setHidden(Boolean(data.hidden));
    setTags(Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : []);
    if (data.date) setDate(String(data.date).replace(' ', 'T').slice(0, 16));
    setStatus({ type: 'ok', msg: '已导入，检查一下标题和标签。' });
    e.target.value = '';
  };

  const onCover = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCover(await compressImage(file, 1400, 0.85));
    e.target.value = '';
  };

  const onImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await compressImage(file);
    const name = `image-${images.length + 1}.jpg`;
    setImages([...images, { name, dataUrl }]);
    insertAtCursor(`\n![](__UPLOAD__${name})\n`);
    e.target.value = '';
  };

  const insertAtCursor = (text) => {
    const el = mdRef.current;
    if (!el) {
      setContent((c) => c + text);
      return;
    }
    const start = el.selectionStart ?? content.length;
    const next = content.slice(0, start) + text + content.slice(start);
    setContent(next);
  };

  const download = () => {
    const md = buildMarkdown({ title, slug: finalSlug, date, content, summary, tags, category, cover: cover && !cover.startsWith('data:') ? cover : '', hidden });
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${finalSlug}.md`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const publish = async () => {
    const token = sessionStorage.getItem('gh_token') || window.prompt('粘贴 GitHub fine-grained token（只需 Contents 读写权限）。只存在当前标签页，关掉即失效。');
    if (!token) return;
    sessionStorage.setItem('gh_token', token);

    if (!title.trim()) {
      setStatus({ type: 'err', msg: '先写个标题。' });
      return;
    }

    setBusy(true);
    setStatus({ type: 'info', msg: '正在上传图片…' });

    try {
      const uploaded = {};
      for (const img of images) {
        const [meta, b64] = img.dataUrl.split(',');
        const path = `public/images/posts/${finalSlug}/${img.name}`;
        await putFile(token, path, b64, `upload image ${img.name}`);
        uploaded[img.name] = `/images/posts/${finalSlug}/${img.name}`;
      }

      let body = content.replace(/__UPLOAD__([^)\s]+)/g, (m, name) => uploaded[name] || m);

      let coverPath = cover;
      let coverName = null;
      if (cover.startsWith('data:')) {
        coverName = `cover-${Date.now()}.jpg`;
        const b64 = cover.split(',')[1];
        await putFile(token, `public/images/posts/${finalSlug}/${coverName}`, b64, 'upload cover');
        coverPath = `/images/posts/${finalSlug}/${coverName}`;
      }

      setStatus({ type: 'info', msg: '正在提交文章…' });
      const md = buildMarkdown({
        title,
        slug: finalSlug,
        date,
        content: body,
        summary,
        tags,
        category,
        cover: coverPath,
        hidden
      });
      await putFile(token, `content/posts/${finalSlug}.md`, toBase64(md), `post: ${title}`);

      body = null;
      setStatus({ type: 'ok', msg: `已提交 ${finalSlug}.md，Actions 构建后 1 分钟左右上线。` });
    } catch (err) {
      setStatus({ type: 'err', msg: `失败：${err.message}` });
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="shell">
      <div className="editor-top" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" className="nav-profile" style={{ padding: 0 }}>
          <img src="/avatar.png" alt="" className="nav-avatar" style={{ width: 40, height: 40 }} />
        </Link>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn" onClick={() => importInput.current?.click()}>导入 MD</button>
          <input ref={importInput} type="file" accept=".md,.markdown,text/markdown" hidden onChange={onImport} />
          <button className="btn" onClick={() => setPreview((v) => !v)}>{preview ? '编辑' : '预览'}</button>
          <button className="btn" onClick={download}>导出 MD</button>
          <button className="btn primary" onClick={publish} disabled={busy}>{busy ? '发布中…' : '发布'}</button>
        </div>
      </div>

      <div className="editor">
        <section className="card editor-main">
          <div className="field">
            <input
              className="input"
              placeholder="标题"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ fontSize: 17, fontWeight: 600 }}
            />
          </div>
          <div className="field">
            <input
              className="input"
              placeholder={`slug（留空用 post-${date.slice(0, 10)}）`}
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />
          </div>

          {preview ? (
            <div className="preview-pane prose" dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <textarea
              ref={mdRef}
              className="textarea md-input"
              placeholder="Markdown 内容"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          )}
        </section>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <section className="card">
            <div className="card-title"><span>封面</span></div>
            <div className="cover-drop" onClick={() => coverInput.current?.click()}>
              {cover ? <img src={cover} alt="封面预览" /> : <span>＋ 点击上传</span>}
            </div>
            <input ref={coverInput} type="file" accept="image/*" hidden onChange={onCover} />
            <div className="field" style={{ marginTop: 10, marginBottom: 0 }}>
              <input
                className="input"
                placeholder="或直接填图片 URL"
                value={cover.startsWith('data:') ? '' : cover}
                onChange={(e) => setCover(e.target.value)}
              />
            </div>
          </section>

          <section className="card">
            <div className="card-title"><span>元信息</span></div>

            <div className="field">
              <textarea
                className="textarea"
                rows={3}
                placeholder="为这篇文章写一段简短摘要"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
              />
            </div>

            <div className="field">
              <input
                className="input"
                placeholder="添加标签（按回车）"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTag();
                  }
                }}
              />
              {tags.length > 0 && (
                <div className="tag-list">
                  {tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                      <button onClick={() => setTags(tags.filter((x) => x !== t))} aria-label={`删除 ${t}`}>×</button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="field">
              <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="field">
              <input className="input" type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>

            <label className="check">
              <input type="checkbox" checked={hidden} onChange={(e) => setHidden(e.target.checked)} />
              隐藏此文章（不出现在列表里）
            </label>
            <p className="hint" style={{ marginTop: 6 }}>
              静态站点没有真正的权限控制，源码仍是公开的。
            </p>
          </section>

          <section className="card">
            <div className="card-title">
              <span>图片管理</span>
              <button className="link-pill" onClick={() => imageInput.current?.click()}>上传</button>
            </div>
            <input ref={imageInput} type="file" accept="image/*" hidden onChange={onImage} />
            <div className="img-grid">
              {images.map((img) => (
                <div key={img.name} className="img-cell">
                  <img src={img.dataUrl} alt={img.name} />
                  <button onClick={() => setImages(images.filter((x) => x.name !== img.name))}>×</button>
                </div>
              ))}
              <div className="img-add" onClick={() => imageInput.current?.click()}>＋</div>
            </div>
            <p className="hint" style={{ marginTop: 8 }}>
              上传后自动插入 <code>![](图片名)</code>，发布会把图片一起提到仓库。
            </p>
          </section>

          {status && <div className={`status ${status.type === 'err' ? 'err' : status.type === 'ok' ? 'ok' : ''}`}>{status.msg}</div>}

          <p className="hint">
            发布需要 GitHub token：Settings → Developer settings → Personal access tokens →
            Fine-grained tokens，只勾选本仓库的 Contents 读写。token 只存在当前标签页。
          </p>
        </aside>
      </div>
    </main>
  );
}
