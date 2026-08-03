import type { Dsp } from "@/types";

type IconProps = { className?: string };

/* Glifos simplificados, monocromos. No son los logos oficiales de marca. */

function Spotify({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M7 9.5c3-.8 6.5-.5 9 1M7.5 12.5c2.5-.6 5.3-.4 7.4.9M8 15.4c2-.5 4.2-.3 5.9.7"
        stroke="#000"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function YouTube({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" />
      <path d="M10 9.2v5.6l5-2.8-5-2.8Z" fill="#000" />
    </svg>
  );
}

function AppleMusic({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M15 6.8 10.2 8v6.4"
        stroke="#000"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="15" r="1.9" fill="#000" />
      <circle cx="14.2" cy="13.6" r="1.7" fill="#000" />
      <path d="M15 6.8v5" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function AmazonMusic({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M7 14.4c3 1.9 7 1.9 10 0"
        stroke="#000"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <rect x="9" y="7.4" width="1.7" height="4.6" rx=".8" fill="#000" />
      <rect x="13.3" y="7.4" width="1.7" height="4.6" rx=".8" fill="#000" />
    </svg>
  );
}

function Tidal({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="m6 6 3 3-3 3-3-3 3-3Zm12 0 3 3-3 3-3-3 3-3Zm-6 0 3 3-3 3-3-3 3-3Zm0 6 3 3-3 3-3-3 3-3Z" />
    </svg>
  );
}

export const dspIcons: Record<Dsp, (p: IconProps) => React.ReactElement> = {
  spotify: Spotify,
  youtube: YouTube,
  apple: AppleMusic,
  amazon: AmazonMusic,
  tidal: Tidal,
};

export const dspLabels: Record<Dsp, string> = {
  spotify: "Spotify",
  youtube: "YouTube",
  apple: "Apple Music",
  amazon: "Amazon Music",
  tidal: "Tidal",
};
