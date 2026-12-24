export default function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M19.1 4.4 A12 12 0 1 0 26.4 10" />
      <path d="M16 0.75 V31.25" />
    </svg>
  );
}