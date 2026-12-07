'use client';

import { useEffect, useRef, useState } from 'react';
import { PlayIcon, PauseIcon, HeartIcon } from './Icons';

export function ClockCard() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000 * 10);
    return () => clearInterval(id);
  }, []);

  const time = now
    ? `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    : '--:--';

  const dateText = now
    ? `${now.getFullYear()}/${now.getMonth() + 1}/${now.getDate()} 周${'日一二三四五六'[now.getDay()]}`
    : '';

  return (
    <section className="card clock-card" aria-label="时钟">
      <div className="clock">
        {time.slice(0, 2)}
        <span className="clock-sep">:</span>
        {time.slice(3)}
      </div>
      <div className="clock-sub">{dateText || '本地时间'}</div>
    </section>
  );
}

export function CalendarCard() {
  const [today, setToday] = useState(null);

  useEffect(() => setToday(new Date()), []);

  const base = today || new Date(2026, 11, 7);
  const year = base.getFullYear();
  const month = base.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leading = (firstDay.getDay() + 6) % 7;
  const cells = [];
  for (let i = 0; i < leading; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const isToday = (d) =>
    today && d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <section className="card" aria-label="日历">
      <div className="cal-head">
        <span>{`${year}/${month + 1}/${today ? today.getDate() : 1}`}</span>
        <span>周{'日一二三四五六'[base.getDay()]}</span>
      </div>
      <div className="cal-grid">
        {['一', '二', '三', '四', '五', '六', '日'].map((d) => (
          <div key={d} className="cal-dow">{d}</div>
        ))}
        {cells.map((d, i) => (
          <div key={i} className={'cal-day' + (d ? '' : ' muted') + (isToday(d) ? ' today' : '')}>
            {d || ''}
          </div>
        ))}
      </div>
    </section>
  );
}

export function MusicCard() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      try {
        await audio.play();
      } catch {
        /* 浏览器可能拦截自动播放 */
      }
    }
  };

  return (
    <section className="card music-card" aria-label="音乐播放器">
      <audio
        ref={audioRef}
        src="/music/in-my-secret-life.mp3"
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          if (a.duration) setProgress((a.currentTime / a.duration) * 100);
        }}
        onEnded={() => {
          setPlaying(false);
          setProgress(0);
        }}
      />
      <div className="music-row">
        <div className="music-meta">
          <div className="music-title">In My Secret Life</div>
          <div className="music-artist">Leonard Cohen</div>
        </div>
        <button className="music-play" onClick={toggle} aria-label={playing ? '暂停' : '播放'}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
      </div>
      <div
        className="music-bar"
        onClick={(e) => {
          const audio = audioRef.current;
          if (!audio || !audio.duration) return;
          const rect = e.currentTarget.getBoundingClientRect();
          audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
        }}
      >
        <div className="music-progress" style={{ width: `${progress}%` }} />
      </div>
    </section>
  );
}

export function LikeCard() {
  const [likes, setLikes] = useState(null);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const stored = Number(localStorage.getItem('likes') || 0);
    const mine = localStorage.getItem('liked') === '1';
    setLikes(stored);
    setLiked(mine);
  }, []);

  const onClick = () => {
    if (liked) return;
    const next = (likes || 0) + 1;
    setLikes(next);
    setLiked(true);
    localStorage.setItem('likes', String(next));
    localStorage.setItem('liked', '1');
  };

  return (
    <section className="card like-card" aria-label="点赞">
      <button className="like-btn" onClick={onClick} aria-label="点赞">
        <HeartIcon style={{ opacity: liked ? 1 : 0.55 }} />
      </button>
      <span className="like-count">{likes === null ? '——' : likes}</span>
    </section>
  );
}
