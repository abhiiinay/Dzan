// Small stroke icons used across the page. All are decorative (aria-hidden);
// the buttons and links that hold them carry their own labels.

const base = { fill: 'none', stroke: 'currentColor', 'aria-hidden': true };

export function ArrowLong({ width = 26 }) {
  return (
    <svg {...base} width={width} height="10" viewBox="0 0 26 10" strokeWidth="1.2">
      <path d="M0 5h24M20 1l4 4-4 4" />
    </svg>
  );
}

export function ArrowRight() {
  return (
    <svg {...base} width="18" height="10" viewBox="0 0 18 10" strokeWidth="1.3">
      <path d="M0 5h16M12 1l4 4-4 4" />
    </svg>
  );
}

export function ArrowLeft() {
  return (
    <svg {...base} width="18" height="10" viewBox="0 0 18 10" strokeWidth="1.3">
      <path d="M18 5H2M6 1L2 5l4 4" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg {...base} width="22" height="12" viewBox="0 0 22 12" strokeWidth="1.5">
      <path d="M0 1h22M0 11h22" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg {...base} width="16" height="16" viewBox="0 0 16 16" strokeWidth="1.5">
      <path d="M2 2l12 12M14 2L2 14" />
    </svg>
  );
}

export function ChatIcon() {
  return (
    <svg {...base} width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.7-2.7l.8-1-1-2z" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg {...base} width="18" height="18" viewBox="0 0 24 24" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg {...base} width="16" height="18" viewBox="0 0 16 20" strokeWidth="1.5" stroke="#84ACAF">
      <path d="M8 19s7-6.2 7-11A7 7 0 0 0 1 8c0 4.8 7 11 7 11z" />
      <circle cx="8" cy="8" r="2.5" />
    </svg>
  );
}

export function QuoteMark() {
  return (
    <svg width="64" height="48" viewBox="0 0 64 48" fill="#84ACAF" aria-hidden="true">
      <path d="M0 48V28C0 12 8 3 24 0l3 6C17 9 13 15 13 22h11v26H0zm37 0V28c0-16 8-25 24-28l3 6c-10 3-14 9-14 16h11v26H37z" />
    </svg>
  );
}

// Social icons: one matching outline set (same 24px grid, same stroke weight),
// so Instagram, Facebook, LinkedIn and YouTube all look the same size and weight.
export function SocialIcon({ name }) {
  const props = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };
  switch (name) {
    case 'instagram':
      return (
        <svg {...props}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" />
        </svg>
      );
    case 'facebook':
      return (
        <svg {...props}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...props}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...props}>
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      );
    default:
      return null;
  }
}

// The line mark from the dzan logo, redrawn as a vector.
export function LogoMark({ className }) {
  return (
    <svg className={className} viewBox="0 0 360 620" fill="none" strokeLinecap="round" aria-hidden="true">
      <g stroke="#84ACAF" strokeOpacity=".6" strokeWidth="14">
        <path d="M35 60V468a130 130 0 0 0 130 130h35" />
        <path d="M95 15V445a110 110 0 0 0 110 110h45" />
        <path d="M145 115V410a90 90 0 0 0 90 90h15" />
        <path d="M185 180V380a60 60 0 0 0 60 60h5" />
        <path d="M228 255V362a20 20 0 0 0 20 20" />
      </g>
      <g stroke="#84ACAF" strokeWidth="16">
        <path d="M165 12C258 12 330 84 330 178V545" />
        <path d="M105 45h30C208 45 265 104 265 178V595" />
      </g>
    </svg>
  );
}