export const Arrow = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M2 12L12 2M12 2H5M12 2V9" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ArrowRight = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M2 7H12M12 7L7 2M12 7L7 12" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const SearchIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="6" cy="6" r="4.2"/><path d="M9.2 9.2L12 12" strokeLinecap="round"/>
  </svg>
);

export const UserIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="7" cy="5" r="2.4"/><path d="M2 12.5c.8-2.3 2.8-3.5 5-3.5s4.2 1.2 5 3.5"/>
  </svg>
);

export const BagIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M3 4.5h8l-.6 7.5a1 1 0 01-1 .9H4.6a1 1 0 01-1-.9L3 4.5z"/>
    <path d="M5.2 4.5V3.2a1.8 1.8 0 113.6 0v1.3" strokeLinecap="round"/>
  </svg>
);

export const Close = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M2 2L12 12M12 2L2 12" strokeLinecap="round"/>
  </svg>
);
