import Link from 'next/link';
import { notFound } from 'next/navigation';
import Nav from '../../../components/Nav';
import { getAllPosts, getPost } from '../../../lib/posts';
import { renderMarkdown } from '../../../lib/markdown';

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  return { title: post ? `${post.title} | shrrrrrrrr` : '文章不存在' };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const html = renderMarkdown(post.content);

  return (
    <main className="shell">
      <div className="page">
        <Nav />
        <div>
          <header className="page-head">
            <div>
              <Link href="/blog/" className="link-pill">← 返回列表</Link>
            </div>
          </header>

          <article className="card article">
            <h1>{post.title}</h1>
            <div className="article-meta">
              {post.date}
              {post.category ? ` · ${post.category}` : ''}
              {post.tags.length ? ` · ${post.tags.join(' / ')}` : ''}
            </div>
            <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          </article>
        </div>
      </div>
    </main>
  );
}
