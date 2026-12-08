'use client';

import { useEffect, useState } from 'react';
import { PlayIcon, PauseIcon, HeartIcon, PrevIcon, NextIcon, LoopIcon, ListIcon, VolumeIcon } from './Icons';
import { useMusic } from './MusicProvider';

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
    <section className="card calendar-card" aria-label="日历">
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

function formatTime(sec) {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function MusicCard() {
  const {
    tracks, index, track, playing, current, duration, volume, mode, modeLabel,
    toggle, next, prev, playIndex, seek, changeVolume, cycleMode
  } = useMusic();
  const [listOpen, setListOpen] = useState(false);

  return (
    <section className="card music-card" aria-label="音乐播放器">
      <div className="music-row">
        <div className="music-meta">
          <div className="music-title">{track.title}</div>
          <div className="music-artist">{track.artist}</div>
        </div>
        <div className="music-controls">
          <button className="mc-btn" onClick={prev} aria-label="上一首" title="上一首">
            <PrevIcon width={16} height={16} />
          </button>
          <button className="music-play" onClick={toggle} aria-label={playing ? '暂停' : '播放'}>
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button className="mc-btn" onClick={next} aria-label="下一首" title="下一首">
            <NextIcon width={16} height={16} />
          </button>
        </div>
      </div>

      <div
        className="music-bar"
        role="progressbar"
        aria-valuenow={Math.round((current / (duration || 1)) * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          seek((e.clientX - rect.left) / rect.width);
        }}
      >
        <div className="music-progress" style={{ width: `${(current / (duration || 1)) * 100}%` }} />
      </div>

      <div className="music-foot">
        <span className="music-time">
          {formatTime(current)} / {formatTime(duration)}
        </span>

        <div className="music-tools">
          <button
            className={'mc-btn' + (mode !== 'list' ? ' on' : '')}
            onClick={cycleMode}
            aria-label={modeLabel}
            title={modeLabel}
          >
            <LoopIcon mode={mode} width={16} height={16} />
          </button>

          <button
            className="mc-btn"
            onClick={() => setListOpen((v) => !v)}
            aria-label="播放列表"
            aria-expanded={listOpen}
            title="播放列表"
          >
            <ListIcon width={16} height={16} />
          </button>

          <span className="music-vol">
            <VolumeIcon width={15} height={15} />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => changeVolume(Number(e.target.value))}
              aria-label="音量"
            />
          </span>
        </div>
      </div>

      {listOpen && (
        <ul className="music-list">
          {tracks.map((t, i) => (
            <li key={t.src}>
              <button
                className={'music-item' + (i === index ? ' active' : '')}
                onClick={() => {
                  playIndex(i);
                  setListOpen(false);
                }}
              >
                <span className="music-item-idx">{i === index && playing ? '▶' : i + 1}</span>
                <span className="music-item-title">{t.title}</span>
                <span className="music-item-artist">{t.artist}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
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
