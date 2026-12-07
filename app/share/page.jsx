import Nav from '../../components/Nav';

export const metadata = { title: '推荐分享 | shrrrrrrrr' };

const items = [
  {
    title: 'MDN Web Docs',
    desc: '查 HTML / CSS / JavaScript 最稳的地方，中文翻译也够用。',
    href: 'https://developer.mozilla.org/zh-CN/'
  },
  {
    title: 'Next.js 文档',
    desc: '这个站就是用 Next.js 写的，App Router 那套看官方示例最快。',
    href: 'https://nextjs.org/docs'
  },
  {
    title: 'GitHub',
    desc: '代码和这个站的源码都在上面。',
    href: 'https://github.com/shrrrrrrrr'
  }
];

export default function SharePage() {
  return (
    <main className="shell">
      <div className="page">
        <Nav />
        <div>
          <header className="page-head">
            <div>
              <h1 className="page-title">推荐分享</h1>
              <p className="page-desc">平时翻得比较多的几个地方</p>
            </div>
          </header>

          <section className="card">
            {items.map((it) => (
              <div key={it.title} className="share-item">
                <span className="share-dot" />
                <div>
                  <div className="post-title">{it.title}</div>
                  <div className="post-sub">{it.desc}</div>
                  <a className="share-link" href={it.href} target="_blank" rel="noreferrer">
                    {it.href.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
