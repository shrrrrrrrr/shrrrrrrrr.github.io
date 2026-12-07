'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function BackBar() {
  const pathname = usePathname() || '/';
  const router = useRouter();

  if (pathname === '/') return null;

  return (
    <div className="backbar">
      <button className="backbar-btn" onClick={() => router.back()} aria-label="返回上一页">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <Link href="/" className="backbar-home">首页</Link>
    </div>
  );
}
