import Link from 'next/link';
import Nav from '../components/Nav';
import { ClockCard, CalendarCard, MusicCard, LikeCard } from '../components/Widgets';
import { PencilIcon, GridIcon, ArrowIcon } from '../components/Icons';
import { getAllPosts } from '../lib/posts';

export default function Home() {
  const posts = getAllPosts();
  const latest = posts[0];

  return (
    <main className="shell">
      <div className="home">
        <div className="col">
          <Nav />

          <section className="card" aria-label="最新文章">
            <div className="card-title">
              <span>最新文章</span>
              <Link href="/blog/" className="link-pill">全部</Link>
            </div>
            {latest ? (
              <Link href={`/blog/${latest.slug}/`} className="post-item">
                <img className="post-thumb" src={latest.cover || '/images/cover-default.svg'} alt="" />
                <div>
                  <div className="post-title">{latest.title}</div>
                  <div className="post-sub">{latest.summary || latest.category}</div>
                  <div className="post-date">{latest.date}</div>
                </div>
              </Link>
            ) : (
              <div className="empty">
                还没有文章
                <br />
                <Link href="/write/" style={{ color: 'var(--brand)' }}>去写第一篇 →</Link>
              </div>
            )}
          </section>
        </div>

        <div className="col">
          <section className="card photo-card" aria-label="相册">
            <div className="photo-grid">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="photo-tile" />
              ))}
            </div>
            <div className="photo-hint">相册整理中</div>
          </section>

          <section className="card welcome-card">
            <img className="welcome-avatar" src="/avatar.png" alt="头像" />
            <div className="welcome-greet">Hi, 我是</div>
            <div className="welcome-line">
              <em>shrrrrrrrr</em>
            </div>
            <div className="clock-sub" style={{ marginTop: 6 }}>记录学习、技术与生活</div>

            <div className="socials">
              <a className="social-btn" href="https://github.com/shrrrrrrrr" target="_blank" rel="noreferrer" aria-label="GitHub">
                <GithubGlyph />
              </a>
              <a className="social-btn" href="mailto:shrbuaa@buaa.edu.cn" aria-label="邮箱">
                <MailGlyph />
              </a>
              <span className="social-btn" title="微信公众号：木质大白">
                <ChatGlyph />
              </span>
            </div>
          </section>

          <section className="card" aria-label="随机推荐">
            <div className="card-title"><span>随机推荐</span></div>
            <Link href="/projects/" className="post-item">
              <div className="post-thumb" style={{ display: 'grid', placeItems: 'center', color: '#7b888e' }}>
                <GridIcon />
              </div>
              <div>
                <div className="post-title">PBL 科创育人平台</div>
                <div className="post-sub">面向「大中小贯通科创育人」的项目式学习管理系统</div>
                <div className="post-date">大创项目</div>
              </div>
            </Link>
          </section>
        </div>

        <div className="col side">
          <div className="write-row">
            <Link href="/write/" className="write-btn">
              <PencilIcon />
              写文章
            </Link>
            <Link href="/blog/" className="icon-btn" aria-label="文章列表">
              <ArrowIcon />
            </Link>
          </div>

          <ClockCard />
          <CalendarCard />
          <MusicCard />
          <LikeCard />
        </div>
      </div>
    </main>
  );
}

function GithubGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.33 1.08 2.9.82.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function MailGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

function ChatGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z" />
    </svg>
  );
}
