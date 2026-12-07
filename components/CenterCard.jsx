'use client';

import { useState } from 'react';
import ContactButtons from './ContactModals';

export default function CenterCard() {
  const [open, setOpen] = useState(false);

  return (
    <section className="card welcome-card center-card">
      <img className="welcome-avatar" src="/avatar.png" alt="头像" />
      <div className="welcome-greet">Hi, 我是</div>
      <div className="welcome-line">
        <em>shrrrrrrrr</em>
      </div>
      <div className="clock-sub">记录学习、技术与生活</div>

      <button
        className="bio-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {open ? '收起' : '自我介绍'}
        <span className={'bio-chevron' + (open ? ' open' : '')}>⌄</span>
      </button>

      <div className={'bio' + (open ? ' open' : '')}>
        <p>
          一个还在读书的学生。平时在学 Java、数据结构与算法、计算机组成原理，也做一点课程项目。
          这个站用来放学习笔记、项目记录，以及一些生活里的东西。
        </p>
      </div>

      <div className="socials">
        <a
          className="social-btn"
          href="https://github.com/shrrrrrrrr"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <GithubGlyph />
        </a>
        <ContactButtons />
      </div>
    </section>
  );
}

function GithubGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.33 1.08 2.9.82.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  );
}
