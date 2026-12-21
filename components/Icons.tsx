import type { ReactNode } from "react";

function Svg({ children, size = 22 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

type P = { size?: number };

export const Arrow = (p: P) => (
  <Svg {...p}><path d="M4 12h16M14 6l6 6-6 6" /></Svg>
);
export const Chevron = ({ size, left }: P & { left?: boolean }) => (
  <Svg size={size}><path d={left ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} /></Svg>
);
export const Calendar = (p: P) => (
  <Svg {...p}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 3v4M16 3v4M3 10h18M8 14h2M14 14h2M8 17.5h2" /></Svg>
);
export const Clock = (p: P) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></Svg>
);
export const Layers = (p: P) => (
  <Svg {...p}><path d="M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5" /></Svg>
);
export const Scissors = (p: P) => (
  <Svg {...p}><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M8.5 7.8L20 18M8.5 16.2L20 6" /></Svg>
);
export const Shield = (p: P) => (
  <Svg {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5" /></Svg>
);
export const Hairpiece = (p: P) => (
  <Svg {...p}><path d="M3 15c2-7 6-9 10-8.5 4 .5 7 3.500 8 8.500-4-2-7-2.500-9-2.500s-5 .5-9 2.500zM8 12c1-2 3-3.500 6-3.500" /></Svg>
);
export const Person = (p: P) => (
  <Svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7M8 7c3 0 5-1 6-2.500" /></Svg>
);
export const Check = (p: P) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.7 2.7L16.5 9.5" /></Svg>
);
export const Phone = (p: P) => (
  <Svg {...p}><path d="M5 3h4l2 5-2.500 1.500a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z" /></Svg>
);
export const Mail = (p: P) => (
  <Svg {...p}><rect x="3" y="5" width="18" height="14" rx="2.500" /><path d="M4 7l8 6 8-6" /></Svg>
);
export const Pin = (p: P) => (
  <Svg {...p}><path d="M12 21s7-6.200 7-12a7 7 0 10-14 0c0 5.800 7 12 7 12z" /><circle cx="12" cy="9" r="2.500" /></Svg>
);
export const Instagram = (p: P) => (
  <Svg {...p}><rect x="3" y="3" width="18" height="18" rx="5.500" /><circle cx="12" cy="12" r="4" /><path d="M17.200 6.800h.01" /></Svg>
);
export const WhatsApp = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 2.8a9.2 9.2 0 00-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1012 2.8z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      fill="currentColor"
      d="M8.7 7.4c.3 0 .6 0 .8.5l.9 2.1c.1.3 0 .5-.2.7l-.5.6c.7 1.4 1.8 2.5 3.3 3.2l.6-.7c.2-.2.4-.3.7-.2l2 .9c.3.2.4.3.3.7-.1 1-1.1 1.8-2.1 1.8-3.3 0-7.5-4.2-7.5-7.3 0-1.1.8-2.300 1.700-2.300z"
    />
  </svg>
);
export const Youtube = (p: P) => (
  <Svg {...p}><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9l5 3-5 3V9z" /></Svg>
);
export const Facebook = (p: P) => (
  <Svg {...p}><path d="M15 3h-2a4 4 0 00-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7.500a1 1 0 011-1h2V3z" /></Svg>
);
export const Sound = ({ size, off }: P & { off?: boolean }) => (
  <Svg size={size}>
    <path d="M4 9h4l5-4v14l-5-4H4V9z" />
    <path d={off ? "M17 9.5l5 5M22 9.5l-5 5" : "M17 8.5a5 5 0 010 7M19.5 6a9 9 0 010 12"} />
  </Svg>
);
