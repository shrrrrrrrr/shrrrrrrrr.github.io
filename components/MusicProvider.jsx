'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { PlayIcon, PauseIcon } from './Icons';

/**
 * 音频用模块级单例，不挂在组件树上。
 * 这样即使路由切换导致 React 重新挂载组件，audio 元素依然是同一个，播放不会中断。
 */
const SRC = '/music/in-my-secret-life.mp3';
let audioEl = null;

function getAudio() {
  if (typeof window === 'undefined') return null;
  if (!audioEl) {
    audioEl = new Audio(SRC);
    audioEl.preload = 'metadata';
    audioEl.volume = 0.85;
  }
  return audioEl;
}

const MusicCtx = createContext(null);

export function useMusic() {
  const ctx = useContext(MusicCtx);
  if (!ctx) throw new Error('useMusic 必须在 MusicProvider 内使用');
  return ctx;
}

export default function MusicProvider({ children }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname() || '/';
  const showDock = pathname !== '/';
  const initialized = useRef(false);

  useEffect(() => {
    const a = getAudio();
    if (!a) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onTime = () => {
      if (a.duration) setProgress(a.currentTime / a.duration);
    };
    const onEnded = () => {
      setPlaying(false);
      setProgress(0);
    };

    a.addEventListener('play', onPlay);
    a.addEventListener('pause', onPause);
    a.addEventListener('timeupdate', onTime);
    a.addEventListener('ended', onEnded);

    // 组件重新挂载时，把已有状态同步回来
    setPlaying(!a.paused && !a.ended);
    if (a.duration) setProgress(a.currentTime / a.duration);
    initialized.current = true;

    return () => {
      a.removeEventListener('play', onPlay);
      a.removeEventListener('pause', onPause);
      a.removeEventListener('timeupdate', onTime);
      a.removeEventListener('ended', onEnded);
    };
  }, []);

  const toggle = async () => {
    const a = getAudio();
    if (!a) return;
    if (a.paused) {
      try {
        await a.play();
      } catch {
        /* 浏览器可能拦截自动播放 */
      }
    } else {
      a.pause();
    }
  };

  const seek = (ratio) => {
    const a = getAudio();
    if (!a || !a.duration) return;
    a.currentTime = Math.min(Math.max(ratio, 0), 1) * a.duration;
    setProgress(a.currentTime / a.duration);
  };

  return (
    <MusicCtx.Provider value={{ playing, progress, toggle, seek }}>
      {children}

      {showDock && (
        <div className="music-dock" role="region" aria-label="音乐播放器">
          <div className="music-dock-meta">
            <span className={'music-dock-dot' + (playing ? ' on' : '')} aria-hidden="true" />
            <div className="music-dock-text">
              <div className="music-dock-title">In My Secret Life</div>
              <div className="music-dock-artist">Leonard Cohen</div>
            </div>
          </div>

          <div
            className="music-dock-bar"
            role="progressbar"
            aria-label="播放进度"
            aria-valuenow={Math.round(progress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              seek((e.clientX - rect.left) / rect.width);
            }}
          >
            <div className="music-dock-progress" style={{ width: `${progress * 100}%` }} />
          </div>

          <button
            className="music-dock-play"
            onClick={toggle}
            aria-label={playing ? '暂停' : '播放'}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        </div>
      )}
    </MusicCtx.Provider>
  );
}
