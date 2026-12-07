import Nav from '../../components/Nav';

export const metadata = { title: '自我介绍 | shrrrrrrrr' };

export default function MePage() {
  return (
    <main className="shell">
      <div className="page">
        <Nav />
        <div>
          <header className="page-head">
            <div>
              <h1 className="page-title">自我介绍</h1>
              <p className="page-desc">关于我，以及这个站在记录什么</p>
            </div>
          </header>

          <section className="card about-hero" style={{ marginBottom: 18 }}>
            <img className="about-avatar" src="/avatar.png" alt="头像" />
            <div className="about-text">
              <h2 style={{ margin: '0 0 8px', fontSize: 22 }}>shrrrrrrrr</h2>
              <p>一个还在读书的学生，平时写点代码，也记点东西。</p>
            </div>
          </section>

          <section className="card" style={{ marginBottom: 18 }}>
            <div className="card-title"><span>现在在做什么</span></div>
            <p className="me-text">
              本科在读，方向偏计算机。课程之外会做一点项目：一个是给中国虚拟现实大会生成式 VR
              影像单元做的投稿平台，另一个是「大中小贯通科创育人」的项目式学习管理系统。
              两个都还在维护，文档和代码都在 GitHub 上。
            </p>
          </section>

          <section className="card" style={{ marginBottom: 18 }}>
            <div className="card-title"><span>在学什么</span></div>
            <ul className="me-list">
              <li>Java 与软件开发基础</li>
              <li>数据结构与算法</li>
              <li>计算机组成原理与体系结构</li>
              <li>高等数学、概率论、离散数学这类课程</li>
            </ul>
            <p className="me-text" style={{ marginTop: 10 }}>
              基础算不上扎实，很多概念是边做边补的。所以写东西时会尽量把「为什么」讲清楚，
              而不是只贴结论。
            </p>
          </section>

          <section className="card">
            <div className="card-title"><span>联系方式</span></div>
            <dl className="kv">
              <dt>邮箱</dt>
              <dd>
                <a href="mailto:shrbuaa@buaa.edu.cn" style={{ color: 'var(--brand)' }}>
                  shrbuaa@buaa.edu.cn
                </a>
              </dd>
              <dt>GitHub</dt>
              <dd>
                <a href="https://github.com/shrrrrrrrr" target="_blank" rel="noreferrer" style={{ color: 'var(--brand)' }}>
                  @shrrrrrrrr
                </a>
              </dd>
              <dt>公众号</dt>
              <dd>木质大白</dd>
            </dl>
          </section>
        </div>
      </div>
    </main>
  );
}
