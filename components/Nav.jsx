'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DocIcon, GridIcon, InfoIcon, StarIcon, GlobeIcon } from './Icons';

const items = [
  { href: '/blog', label: '近期文章', Icon: DocIcon },
  { href: '/projects', label: '我的项目', Icon: GridIcon },
  { href: '/about', label: '关于网站', Icon: InfoIcon },
  { href: '/share', label: '推荐分享', Icon: StarIcon },
  { href: '/blogs', label: '优秀博客', Icon: GlobeIcon }
];

export default function Nav() {
  const pathname = usePathname() || '/';

  return (
    <nav className="card nav-card" aria-label="站点导航">
      <Link href="/" className="nav-profile">
        <img src="/avatar.png" alt="头像" className="nav-avatar" />
        <div>
          <div className="nav-name">shrrrrrrrr</div>
          <div className="nav-badge">开发中</div>
        </div>
      </Link>

      <div className="nav-group">GENERAL</div>
      {items.map(({ href, label, Icon }) => {
        const active = pathname === href || pathname.startsWith(href + '/');
        return (
          <Link key={href} href={href} className={'nav-item' + (active ? ' active' : '')}>
            <Icon />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
