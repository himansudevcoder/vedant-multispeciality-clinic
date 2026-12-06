const PATHS = {
  tooth: <path d="M8 3c-2.200 0-4 1.800-4 4.500 0 2.200 1 3.200 1.500 5.500.5 2.300.5 7 2 7s1-4 2.500-4 1 4 2.500 4 1.500-4.700 2-7c.5-2.300 1.500-3.300 1.500-5.500C16 4.800 14.200 3 12 3c-1 0-1.500.5-2 .5S9 3 8 3z" />,
  xray: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M12 7v10M8 9.500c1 1 7 1 8 0M8 13.500c1 1 7 1 8 0" /></>,
  ecg: <path d="M2 12h4l2-6 4 12 3-9 2 3h5" />,
  flask: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8" />,
  pill: <><rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)" /><path d="M9.200 9.200l5.600 5.600" /></>,
  phone: <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  pin: <><path d="M12 21s7-6.100 7-11a7 7 0 0 0-14 0c0 4.900 7 11 7 11z" /><circle cx="12" cy="10" r="2.500" /></>,
  heart: <path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.500A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z" />,
  building: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4" /></>,
  whatsapp: <><path d="M3 21l1.700-5A8.500 8.500 0 1 1 8 19.300z" /><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-2-2-1-1 .8c-1-.5-2-1.500-2.500-2.500l.8-1-1-2z" /></>,
  access: <><circle cx="12" cy="4.500" r="1.800" /><path d="M5 8.500h14M12 8.500v5.500M9 21l3-7 3 7" /></>,
  chevL: <path d="M15 5l-7 7 7 7" />,
  chevR: <path d="M9 5l7 7-7 7" />,
  pause: <path d="M8 5v14M16 5v14" />,
  play: <path d="M7 4l13 8-13 8z" />,
  facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.500c0-.3.2-.5.5-.5z" />,
  instagram: <><rect x="3.500" y="3.500" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.800" /><path d="M17 7h.01" /></>,
  youtube: <><rect x="2.500" y="5.500" width="19" height="13" rx="4" /><path d="M10 9.500l5 2.500-5 2.500z" /></>,
  x: <path d="M4 4l16 16M20 4L4 20" />,
  linkedin: <path d="M6 9v11M6 5v.01M11 20v-7a3 3 0 0 1 6 0v7M11 9v11" />,
  star: <path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" />,
  calendar: <><rect x="3.500" y="5" width="17" height="15.500" rx="3" /><path d="M8 3v4M16 3v4M3.500 10h17" /></>,
  check: <path d="M5 12.500l4.500 4.500L19 7" />,
} as const;

export type IconName = keyof typeof PATHS;

export default function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  );
}
