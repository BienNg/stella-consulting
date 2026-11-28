import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 22): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
});

// Stella's mark: a four-point star.
export const StarMark = ({ size = 22, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...p}>
    <path d="M12 1.5c.5 4.9 2.6 7 7.5 7.5v.1c-4.9.5-7 2.6-7.5 7.5h-.1c-.5-4.9-2.6-7-7.5-7.5V9c4.9-.5 7-2.6 7.5-7.5z" transform="translate(0 3)" fill="currentColor" />
  </svg>
);

export const ArrowRight = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Check = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M5 12.5l4.2 4.2L19 7" /></svg>
);
export const Cross = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const Plus = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M12 5v14M5 12h14" /></svg>
);
export const Play = ({ size = 28, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...p}><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
);
export const Camera = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M4 8h3l2-2.5h6L17 8h3v11H4z" /><circle cx="12" cy="13.5" r="3.5" /></svg>
);
export const Magnet = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M6 4v7a6 6 0 0012 0V4h-4v7a2 2 0 01-4 0V4z" /><path d="M6 8h4M14 8h4" /></svg>
);
export const Wave = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M3 15c2.5 0 2.5-6 5-6s2.5 8 5 8 2.5-10 5-10c1.4 0 2 1.5 3 3" /></svg>
);
export const Scale = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 6a2.5 2.5 0 005 0zM19 8l-2.5 6a2.5 2.5 0 005 0z" /></svg>
);
export const Diamond = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M6 4h12l3 5-9 11L3 9z" /><path d="M3 9h18M9 4l3 16 3-16" /></svg>
);
export const Gears = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" /></svg>
);
export const Funnel = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M3 5h18l-7 8v6l-4 2v-8z" /></svg>
);
export const Handshake = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M3 12l4-4 4 2 3-2 7 4" /><path d="M7 14l3 3c.8.8 2 .8 2.8 0l4.2-4.2" /><path d="M3 12l3 3M21 12l-3 3" /></svg>
);
export const Search = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></svg>
);
export const Chat = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h8M8 13h5" /></svg>
);
export const Calendar = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
);
export const Script = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M6 3h9l4 4v14H6z" /><path d="M15 3v4h4M9 12h7M9 16h5" /></svg>
);
export const Target = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="0.8" fill="currentColor" /></svg>
);
export const Users = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><circle cx="9" cy="8.5" r="3.2" /><path d="M3 19c.6-3.4 3-5 6-5s5.4 1.6 6 5" /><circle cx="17" cy="9.5" r="2.5" /><path d="M16.5 14.2c2.4.2 4 1.7 4.5 4.3" /></svg>
);
export const Facebook = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...p}><path fill="currentColor" d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.1v3h2.5V21z" /></svg>
);
