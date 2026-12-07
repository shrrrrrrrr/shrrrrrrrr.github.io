import Link from 'next/link';
import Nav from '../components/Nav';
import CenterCard from '../components/CenterCard';
import { ClockCard, CalendarCard, MusicCard, LikeCard } from '../components/Widgets';
import { PencilIcon, GridIcon } from '../components/Icons';
import { getAllPosts } from '../lib/posts';

/**
 * 首页是一个以头像卡为中心的环形排布：
 * 其余卡片围着中心放，按顺时针方向依次入场，最后出现中心卡。
 */
export default function Home() {
  const posts = getAllPosts();
  const latest = posts[0];

  return (
    <main className="shell shell-orbit">
      <div className="orbit">
        <div className="orbit-item w-write" style={{ left: '62%', top: '8%', '--i': 0 }}>
          <Link href="/write/" className="write-btn">
            <PencilIcon />
            写文章
          </Link>
        </div>

        <div className="orbit-item w-clock" style={{ left: '77%', top: '19%', '--i': 1 }}>
          <ClockCard />
        </div>

        <div className="orbit-item w-cal" style={{ left: '86%', top: '47%', '--i': 2 }}>
          <CalendarCard />
        </div>

        <div className="orbit-item w-music" style={{ left: '74%', top: '80%', '--i': 3 }}>
          <MusicCard />
        </div>

        <div className="orbit-item w-like" style={{ left: '52%', top: '88%', '--i': 4 }}>
          <LikeCard />
        </div>

        <div className="orbit-item w-latest" style={{ left: '16%', top: '82%', '--i': 5 }}>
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

        <div className="orbit-item w-nav" style={{ left: '10%', top: '42%', '--i': 6 }}>
          <Nav />
        </div>

        <div className="orbit-item w-photo" style={{ left: '36%', top: '12%', '--i': 8 }}>
          <section className="card photo-card" aria-label="相册">
            <div className="photo-grid">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="photo-tile" />
              ))}
            </div>
            <div className="photo-hint">相册整理中</div>
          </section>
        </div>

        <div className="orbit-center" style={{ '--i': 9 }}>
          <CenterCard />
        </div>
      </div>
    </main>
  );
}
