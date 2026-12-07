import Link from 'next/link';
import Nav from '../../components/Nav';
import { getAllPosts } from '../../lib/posts';

export const metadata = { title: '近期文章 | shrrrrrrrr' };

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="shell">
      <div className="page">
        <Nav />
        <div>
          <header className="page-head">
            <div>
              <h1 className="page-title">近期文章</h1>
              <p className="page-desc">{posts.length ? `共 ${posts.length} 篇` : '还没有文章'}</p>
            </div>
            <Link href="/write/" className="btn primary">写文章</Link>
          </header>

          <section className="card">
            {posts.length === 0 && (
              <div className="empty">
                这里还空着。
                <br />
                <Link href="/write/" style={{ color: 'var(--brand)' }}>去写第一篇 →</Link>
              </div>
            )}
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className="post-item">
                <img className="post-thumb" src={p.cover || '/images/cover-default.svg'} alt="" />
                <div>
                  <div className="post-title">{p.title}</div>
                  <div className="post-sub">{p.summary || p.category}</div>
                  <div className="post-date">
                    {p.date}
                    {p.tags.length ? ` · ${p.tags.join(' / ')}` : ''}
                  </div>
                </div>
              </Link>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
