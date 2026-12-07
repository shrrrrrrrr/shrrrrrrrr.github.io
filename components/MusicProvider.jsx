'use client';

import { createContext, useContext, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { PlayIcon, PauseIcon } from './Icons';

const MusicCtx = createContext(null);

export function useMusic() {
  const ctx = useContext(MusicCtx);
  if (!ctx) throw new Error('useMusic 必须在 MusicProvider 内使用');
  return ctx;
}

/**
 * 音频元素挂在 layout 里，路由切换时不会卸载，所以播放不会中断。
 * 离开首页后，右下角出现一个迷你播放条。
 */
export default function MusicProvider({ children }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname() || '/';
  const showDock = pathname !== '/';

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      try {
        await a.play();
      } catch {
        /* 浏览器可能拦截 */
      }
    } else {
      a.pause();
    }
  };

  const seek = (ratio) => {
    const a = audioRef.current;
    if (!a || !a.duration) return;
    a.currentTime = Math.min(Math.max(ratio, 0), 1) * a.duration;
    setProgress(a.currentTime / a.duration);
  };

  return (
    <MusicCtx.Provider value={{ playing, progress, toggle, seek }}>
      {children}

      <audio
        ref={audioRef}
        src="/music/in-my-secret-life.mp3"
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          if (a.duration) setProgress(a.currentTime / a.duration);
        }}
        onEnded={() => {
          setPlaying(false);
          setProgress(0);
        }}
      />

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
