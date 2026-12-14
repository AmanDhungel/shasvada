/** Small line icons from the design. All decorative. */

export function ArrowUpRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 13L13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 3.5L13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function ArrowDown({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2v12M3 9l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function CloseIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
      <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z" />
      <path d="M9 9.5c.3 1.6 1.9 3.6 4 4.5l1.2-1.2 2 1-.5 1.6c-3.5.3-7.4-3.6-7.6-7l1.6-.5 1 2z" />
    </svg>
  );
}

/** The assistant: a small robot that bobs, blinks and waves. */
export function BotIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      <g className="sv-bob">
        <path d="M30 17v-6" stroke="#E8E9E6" strokeWidth="2" strokeLinecap="round" />
        <rect x="27.4" y="6.4" width="5.2" height="5.2" rx="1" fill="#B08D57" transform="rotate(45 30 9)" />
        <rect x="9.5" y="29" width="4" height="10" rx="1.5" fill="#A8B7C9" />
        <rect x="46.5" y="29" width="4" height="10" rx="1.5" fill="#A8B7C9" />
        <rect x="13" y="17" width="34" height="32" rx="9" fill="#E8E9E6" />
        <rect x="17" y="24" width="26" height="15" rx="6" fill="#080D18" />
        <rect className="sv-eyes" x="22" y="28.5" width="4.4" height="6" rx="2.2" fill="#A8B7C9" />
        <rect className="sv-eyes" x="33.6" y="28.5" width="4.4" height="6" rx="2.2" fill="#A8B7C9" />
        <path d="M25 43.2c2.8 2 7.2 2 10 0" fill="none" stroke="#252B36" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="sv-wave">
        <path d="M49 37.5c2.6-1.6 4-4.6 4.4-8.6" fill="none" stroke="#E8E9E6" strokeWidth="3.2" strokeLinecap="round" />
        <rect x="49" y="19.5" width="9.4" height="9.6" rx="3.2" fill="#E8E9E6" />
        <rect x="49.3" y="14.6" width="2" height="6.4" rx="1" fill="#E8E9E6" />
        <rect x="51.8" y="13.4" width="2" height="7.4" rx="1" fill="#E8E9E6" />
        <rect x="54.3" y="13.8" width="2" height="7" rx="1" fill="#E8E9E6" />
        <rect x="56.7" y="15.4" width="1.9" height="5.8" rx="0.95" fill="#E8E9E6" />
        <rect x="45.6" y="22.4" width="5.2" height="2.6" rx="1.3" fill="#E8E9E6" transform="rotate(-38 48.2 23.7)" />
      </g>
    </svg>
  );
}
