'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const EMAIL = 'shrbuaa@buaa.edu.cn';
const WECHAT = '木质大白';

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // 旧浏览器 / 非安全上下文时的兜底
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(el);
    return ok;
  }
}

export default function ContactButtons() {
  const [open, setOpen] = useState(null); // 'email' | 'wechat'
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const show = (kind) => {
    setCopied(false);
    setOpen(kind);
  };

  const onCopy = async (text) => {
    const ok = await copyText(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <>
      <button className="social-btn" onClick={() => show('email')} aria-label="邮箱" title="邮箱">
        <MailGlyph />
      </button>
      <button className="social-btn" onClick={() => show('wechat')} aria-label="微信公众号" title="微信公众号">
        <ChatGlyph />
      </button>

      {mounted && open && createPortal(
        <div
          className="modal-mask"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(null);
          }}
        >
          <div className="modal" role="dialog" aria-modal="true" aria-label={open === 'email' ? '邮箱' : '微信公众号'}>
            <button className="modal-close" onClick={() => setOpen(null)} aria-label="关闭">
              ×
            </button>

            {open === 'email' ? (
              <>
                <div className="modal-kicker">CONTACT</div>
                <h2 className="modal-title">给我写邮件</h2>
                <p className="modal-desc">课程、项目合作或者只是想聊聊，都欢迎。</p>

                <div className="modal-code">{EMAIL}</div>

                <div className="modal-actions">
                  <button className="btn primary" onClick={() => onCopy(EMAIL)}>
                    {copied ? '已复制 ✓' : '复制邮箱'}
                  </button>
                  <a className="btn" href={`mailto:${EMAIL}`}>
                    打开邮件应用
                  </a>
                </div>
              </>
            ) : (
              <>
                <div className="modal-kicker">WECHAT</div>
                <div className="modal-wechat">
                  <img className="modal-avatar" src="/images/wechat-avatar.jpg" alt="公众号头像" />
                  <div>
                    <h2 className="modal-title" style={{ marginBottom: 2 }}>{WECHAT}</h2>
                    <p className="modal-desc" style={{ margin: 0 }}>微信公众号</p>
                  </div>
                </div>

                <p className="modal-desc" style={{ marginTop: 14 }}>
                  在微信里搜索公众号名称就能找到我，暂时还没有生成二维码。
                </p>

                <div className="modal-code">{WECHAT}</div>

                <div className="modal-actions">
                  <button className="btn primary" onClick={() => onCopy(WECHAT)}>
                    {copied ? '已复制 ✓' : '复制公众号名称'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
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
