import Nav from '../../components/Nav';

export const metadata = { title: '关于网站 | shrrrrrrrr' };

export default function AboutPage() {
  return (
    <main className="shell">
      <div className="page">
        <Nav />
        <div>
          <header className="page-head">
            <div>
              <h1 className="page-title">关于网站</h1>
              <p className="page-desc">这个站是干什么的，以及怎么联系我</p>
            </div>
          </header>

          <section className="card about-hero" style={{ marginBottom: 18 }}>
            <img className="about-avatar" src="/avatar.png" alt="头像" />
            <div className="about-text">
              <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>shrrrrrrrr</h2>
              <p>在北航读书，做点开发，也写点东西。</p>
              <p>这里放项目、文章和平时顺手收藏的链接。</p>
            </div>
          </section>

          <section className="card">
            <div className="card-title"><span>站点</span></div>
            <dl className="kv">
              <dt>名字</dt><dd>shrrrrrrrr</dd>
              <dt>邮箱</dt><dd><a href="mailto:shrbuaa@buaa.edu.cn" style={{ color: 'var(--brand)' }}>shrbuaa@buaa.edu.cn</a></dd>
              <dt>GitHub</dt><dd><a href="https://github.com/shrrrrrrrr" target="_blank" rel="noreferrer" style={{ color: 'var(--brand)' }}>@shrrrrrrr</a></dd>
              <dt>公众号</dt><dd>木质大白</dd>
              <dt>技术栈</dt><dd>Next.js · React · 静态导出到 GitHub Pages</dd>
            </dl>
          </section>
        </div>
      </div>
    </main>
  );
}
