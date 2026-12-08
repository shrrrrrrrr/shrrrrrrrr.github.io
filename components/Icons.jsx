const base = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
};

export const DocIcon = (p) => (
  <svg {...base} {...p}><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5" /><path d="M10 13h6M10 17h6" /></svg>
);
export const GridIcon = (p) => (
  <svg {...base} {...p}><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></svg>
);
export const InfoIcon = (p) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></svg>
);
export const StarIcon = (p) => (
  <svg {...base} {...p}><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></svg>
);
export const GlobeIcon = (p) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" /></svg>
);
export const PencilIcon = (p) => (
  <svg {...base} {...p}><path d="M4 20h4l10-10-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></svg>
);
export const PlayIcon = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none"><path d="M8 5v14l11-7z" /></svg>
);
export const PauseIcon = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
);
export const HeartIcon = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none"><path d="M12 20s-7-4.4-7-9.3A4 4 0 0 1 12 7a4 4 0 0 1 7 3.7C19 15.6 12 20 12 20z" /></svg>
);
export const GithubIcon = (p) => (
  <svg {...base} {...p}><path d="M9 19c-4.3 1.4-4.3-2.2-6-2.7m12 5.2v-3.4c0-1 .1-1.4-.5-2 2.3-.3 4.5-1.2 4.5-5A3.9 3.9 0 0 0 18 8.2a3.6 3.6 0 0 0-.1-2.7s-1.1-.3-3.5 1.3a12 12 0 0 0-6.4 0C5.6 5.2 4.5 5.5 4.5 5.5A3.6 3.6 0 0 0 4.4 8.2 3.9 3.9 0 0 0 3 11c0 3.8 2.2 4.7 4.5 5-.4.4-.5.9-.5 1.5V21" /></svg>
);
export const MailIcon = (p) => (
  <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
);
export const ChatIcon = (p) => (
  <svg {...base} {...p}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z" /></svg>
);
export const ExternalIcon = (p) => (
  <svg {...base} {...p}><path d="M14 4h6v6" /><path d="M20 4 11 13" /><path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" /></svg>
);
export const ImageIcon = (p) => (
  <svg {...base} {...p}><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="1.6" /><path d="m4 18 5-5 4 4 3-3 4 4" /></svg>
);
export const ArrowIcon = (p) => (
  <svg {...base} {...p}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
);

export const PrevIcon = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <rect x="5" y="5" width="2.4" height="14" rx="1" />
    <path d="M19 6.2v11.6c0 .8-.9 1.3-1.6.8l-8-5.8a1 1 0 0 1 0-1.6l8-5.8c.7-.5 1.6 0 1.6.8z" />
  </svg>
);

export const NextIcon = (p) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <rect x="16.6" y="5" width="2.4" height="14" rx="1" />
    <path d="M5 6.2v11.6c0 .8.9 1.3 1.6.8l8-5.8a1 1 0 0 0 0-1.6l-8-5.8C5.9 4.9 5 5.4 5 6.2z" />
  </svg>
);

export const LoopIcon = ({ mode = 'list', ...p }) => (
  <svg {...base} {...p}>
    {mode === 'shuffle' ? (
      <>
        <path d="M16 3h5v5" />
        <path d="M4 20 21 3" />
        <path d="M21 16v5h-5" />
        <path d="M15 15 21 21" />
        <path d="M4 4l5 5" />
      </>
    ) : (
      <>
        <path d="M17 2.5 20.5 6 17 9.5" />
        <path d="M3.5 12v-2A4 4 0 0 1 7.5 6h13" />
        <path d="M7 21.5 3.5 18 7 14.5" />
        <path d="M20.5 12v2a4 4 0 0 1-4 4h-13" />
        {mode === 'one' && <path d="M12 10.2v4.2M12 10.2l-1.2.9" />}
      </>
    )}
  </svg>
);

export const ListIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M9 6h11M9 12h11M9 18h11" />
    <circle cx="4.5" cy="6" r="1" fill="currentColor" stroke="none" />
    <circle cx="4.5" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="4.5" cy="18" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const VolumeIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M4 9.5h3L12 5v14l-5-4.5H4z" />
    <path d="M16 8.6a5 5 0 0 1 0 6.8" />
    <path d="M18.6 6.2a8.5 8.5 0 0 1 0 11.6" />
  </svg>
);