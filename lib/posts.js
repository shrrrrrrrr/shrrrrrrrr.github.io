import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { toDateString } from './markdown';

const postsDir = path.join(process.cwd(), 'content', 'posts');

function normalize(file) {
  const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
  const { data, content } = matter(raw);
  const slug = data.slug || file.replace(/\.md$/, '');
  return {
    slug,
    title: data.title || slug,
    date: toDateString(data.date),
    summary: data.summary || '',
    tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
    category: data.category || '未分类',
    cover: data.cover || '',
    hidden: Boolean(data.hidden),
    content
  };
}

export function getAllPosts() {
  if (!fs.existsSync(postsDir)) return [];
  return fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith('.md'))
    .map(normalize)
    .filter((p) => !p.hidden)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

export function getPost(slug) {
  if (!fs.existsSync(postsDir)) return null;
  const file = fs.readdirSync(postsDir).find((f) => f.endsWith('.md') && f.replace(/\.md$/, '') === slug);
  if (!file) return null;
  const post = normalize(file);
  return post.hidden ? null : post;
}
