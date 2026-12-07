import Nav from '../../components/Nav';
import { GithubIcon, ChatIcon } from '../../components/Icons';

export const metadata = { title: '优秀博客 | shrrrrrrrr' };

export default function BlogsPage() {
  return (
    <main className="shell">
      <div className="page">
        <Nav />
        <div>
          <header className="page-head">
            <div>
              <h1 className="page-title">优秀博客</h1>
              <p className="page-desc">友链：GitHub 和公众号</p>
            </div>
          </header>

          <div className="friend-grid">
            <a className="card friend-card" href="https://github.com/shrrrrrrrr" target="_blank" rel="noreferrer">
              <span className="friend-avatar" style={{ display: 'grid', placeItems: 'center', color: '#334f52' }}>
                <GithubIcon width="24" height="24" />
              </span>
              <div>
                <div className="friend-name">GitHub · shrrrrrrrr</div>
                <div className="friend-desc">代码、项目，还有这个站的源码</div>
              </div>
            </a>

            <div className="card friend-card">
              <span className="friend-avatar" style={{ display: 'grid', placeItems: 'center', color: 'var(--brand)' }}>
                <ChatIcon width="24" height="24" />
              </span>
              <div>
                <div className="friend-name">公众号 · 木质大白</div>
                <div className="friend-desc">微信搜索「木质大白」</div>
              </div>
            </div>
          </div>

          <p className="hint" style={{ marginTop: 14 }}>
            公众号暂时没有网页版主页，所以这里只写了名字；有链接了再补。
          </p>
        </div>
      </div>
    </main>
  );
}
