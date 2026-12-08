'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { PlayIcon, PauseIcon, PrevIcon, NextIcon } from './Icons';

/**
 * 播放器状态放在模块级：音频元素和播放列表都不挂在组件树上，
 * 路由切换、组件重挂载都不会中断播放。
 */
export const TRACKS = [
  { src: '/music/sore-wa-ongaku.mp3', title: '所以我放弃了音乐', artist: 'Yorushika' },
  { src: '/music/kataware-doki.mp3', title: 'かたわれ時', artist: 'RADWIMPS' },
  { src: '/music/hanabi-taikai.m4a', title: '花火大会', artist: 'RADWIMPS' },
  { src: '/music/heixiu-kuangxiangqu.mp3', title: '嘿咻狂想曲', artist: '罗小黑战记' },
  { src: '/music/in-my-secret-life.mp3', title: 'In My Secret Life', artist: 'Leonard Cohen' }
];

const MODES = ['list', 'one', 'shuffle'];
const MODE_LABEL = { list: '列表循环', one: '单曲循环', shuffle: '随机播放' };

let audioEl = null;
const saved = { index: 0, volume: 0.85, mode: 'list' };

function getAudio() {
  if (typeof window === 'undefined') return null;
  if (!audioEl) {
    audioEl = new Audio(TRACKS[saved.index].src);
    audioEl.preload = 'metadata';
    audioEl.volume = saved.volume;
  }
  return audioEl;
}

function loadTrack(audio, index) {
  saved.index = index;
  audio.src = TRACKS[index].src;
  audio.load();
}

const MusicCtx = createContext(null);

export function useMusic() {
  const ctx = useContext(MusicCtx);
  if (!ctx) throw new Error('useMusic 必须在 MusicProvider 内使用');
  return ctx;
}

export default function MusicProvider({ children }) {
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [index, setIndex] = useState(saved.index);
  const [volume, setVolume] = useState(saved.volume);
  const [mode, setMode] = useState(saved.mode);
  const pathname = usePathname() || '/';
  const showDock = pathname !== '/';

  useEffect(() => {
    const a = getAudio();
    if (!a) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onTime = () => {
      setCurrent(a.currentTime || 0);
      if (a.duration && !Number.isNaN(a.duration)) setDuration(a.duration);
    };
    const onMeta = () => {
      if (a.duration && !Number.isNaN(a.duration)) setDuration(a.duration);
    };
    const onEnded = () => {
      if (saved.mode === 'one') {
        a.currentTime = 0;
        a.play().catch(() => {});
        return;
      }
      if (saved.mode === 'shuffle' && TRACKS.length > 1) {
        playIndexInternal(Math.floor(Math.random() * TRACKS.length));
        return;
      }
      playIndexInternal((saved.index + 1) % TRACKS.length);
    };

    a.addEventListener('play', onPlay);
    a.addEventListener('pause', onPause);
    a.addEventListener('timeupdate', onTime);
    a.addEventListener('loadedmetadata', onMeta);
    a.addEventListener('ended', onEnded);

    setPlaying(!a.paused && !a.ended);
    setCurrent(a.currentTime || 0);
    if (a.duration && !Number.isNaN(a.duration)) setDuration(a.duration);

    return () => {
      a.removeEventListener('play', onPlay);
      a.removeEventListener('pause', onPause);
      a.removeEventListener('timeupdate', onTime);
      a.removeEventListener('loadedmetadata', onMeta);
      a.removeEventListener('ended', onEnded);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function playIndexInternal(i) {
    const a = getAudio();
    if (!a) return;
    const safe = (i + TRACKS.length) % TRACKS.length;
    setIndex(safe);
    loadTrack(a, safe);
    setCurrent(0);
    a.play().catch(() => {});
  }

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

  const next = () => {
    if (saved.mode === 'shuffle' && TRACKS.length > 1) {
      let n = saved.index;
      while (n === saved.index) n = Math.floor(Math.random() * TRACKS.length);
      playIndexInternal(n);
      return;
    }
    playIndexInternal(saved.index + 1);
  };

  const prev = () => playIndexInternal(saved.index - 1);

  const playIndex = (i) => playIndexInternal(i);

  const seek = (ratio) => {
    const a = getAudio();
    if (!a || !a.duration) return;
    a.currentTime = Math.min(Math.max(ratio, 0), 1) * a.duration;
    setCurrent(a.currentTime);
  };

  const changeVolume = (v) => {
    const a = getAudio();
    const val = Math.min(Math.max(v, 0), 1);
    saved.volume = val;
    if (a) a.volume = val;
    setVolume(val);
  };

  const cycleMode = () => {
    const nextMode = MODES[(MODES.indexOf(saved.mode) + 1) % MODES.length];
    saved.mode = nextMode;
    setMode(nextMode);
  };

  const value = {
    tracks: TRACKS,
    index,
    track: TRACKS[index],
    playing,
    current,
    duration,
    volume,
    mode,
    modeLabel: MODE_LABEL[mode],
    toggle,
    next,
    prev,
    playIndex,
    seek,
    changeVolume,
    cycleMode
  };

  return (
    <MusicCtx.Provider value={value}>
      {children}

      {showDock && (
        <div className="music-dock" role="region" aria-label="音乐播放器">
          <div className="music-dock-meta">
            <span className={'music-dock-dot' + (playing ? ' on' : '')} aria-hidden="true" />
            <div className="music-dock-text">
              <div className="music-dock-title">{value.track.title}</div>
              <div className="music-dock-artist">{value.track.artist}</div>
            </div>
          </div>

          <div
            className="music-dock-bar"
            role="progressbar"
            aria-label="播放进度"
            aria-valuenow={Math.round((current / (duration || 1)) * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              seek((e.clientX - rect.left) / rect.width);
            }}
          >
            <div className="music-dock-progress" style={{ width: `${(current / (duration || 1)) * 100}%` }} />
          </div>

          <div className="music-dock-btns">
            <button className="dock-btn" onClick={prev} aria-label="上一首">
              <PrevIcon width={14} height={14} />
            </button>
            <button className="music-dock-play" onClick={toggle} aria-label={playing ? '暂停' : '播放'}>
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button className="dock-btn" onClick={next} aria-label="下一首">
              <NextIcon width={14} height={14} />
            </button>
          </div>
        </div>
      )}
    </MusicCtx.Provider>
  );
}
