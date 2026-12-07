import Nav from '../../components/Nav';
import { ExternalIcon } from '../../components/Icons';

export const metadata = { title: '我的项目 | shrrrrrrrr' };

const projects = [
  {
    tag: 'TypeScript',
    title: 'ChinaVR 2026 投稿平台',
    desc: '第二十六届中国虚拟现实大会生成式 VR 影像单元的投稿平台',
    note: '投稿 · 资格审查 · 评审流转',
    site: 'https://submit.otherworld-studio.cn/',
    repo: 'https://github.com/shrrrrrrrr/AIGC-submission-system'
  },
  {
    tag: 'React · Express',
    title: 'PBL 科创育人平台',
    desc: '面向「大中小贯通科创育人」的项目式学习管理系统，是我们的大创项目',
    note: '课程 · 知识卡片 · 学情',
    site: 'https://otherworld-studio.cn/',
    repo: 'https://github.com/nmg233/web'
  }
];

export default function ProjectsPage() {
  return (
    <main className="shell">
      <div className="page">
        <Nav />
        <div>
          <header className="page-head">
            <div>
              <h1 className="page-title">我的项目</h1>
              <p className="page-desc">做过的东西，两个还在维护</p>
            </div>
          </header>

          <div className="project-grid">
            {projects.map((p) => (
              <article key={p.title} className="card project-card">
                <span className="project-tag">{p.tag}</span>
                <h2 className="project-title">{p.title}</h2>
                <p className="project-desc">{p.desc}</p>
                <p className="hint">{p.note}</p>
                <div className="project-links">
                  <a className="link-pill" href={p.site} target="_blank" rel="noreferrer">
                    访问站点
                  </a>
                  <a className="link-pill" href={p.repo} target="_blank" rel="noreferrer">
                    <ExternalIcon width="13" height="13" style={{ verticalAlign: '-2px', marginRight: 4 }} />
                    仓库
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
