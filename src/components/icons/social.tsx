/** Íconos de plataformas, inline (evita una dependencia sólo por esto). */

export function YoutubeMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  );
}

export function AppleMusicMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M23.1 6.3c0-.5 0-1-.1-1.4a5 5 0 0 0-.6-1.9A4 4 0 0 0 20.7 1a5 5 0 0 0-1.9-.6L17.4.3H6.6l-1.4.1a5 5 0 0 0-1.9.6A4 4 0 0 0 1.6 3a5 5 0 0 0-.6 1.9l-.1 1.4v11.4l.1 1.4a5 5 0 0 0 .6 1.9A4 4 0 0 0 3.3 23a5 5 0 0 0 1.9.6l1.4.1h10.8l1.4-.1a5 5 0 0 0 1.9-.6 4 4 0 0 0 1.7-1.7 5 5 0 0 0 .6-1.9l.1-1.4V6.3Zm-6.5-.9v9.9a2.6 2.6 0 0 1-.5 1.7 2.5 2.5 0 0 1-1.6.9l-.8.2a2 2 0 0 1-2.3-1.5 2 2 0 0 1 1.4-2.4l1.2-.3c.5-.1.7-.4.7-.9V8.2c0-.3-.1-.4-.4-.3l-4.9 1c-.3.1-.4.2-.4.6v7.7a2.6 2.6 0 0 1-.5 1.7 2.5 2.5 0 0 1-1.6.9l-.8.2a2 2 0 0 1-2.3-1.5A2 2 0 0 1 4.6 16l1.2-.3c.5-.1.7-.4.7-.9V6.9c0-.6.3-.9.9-1l9.3-1.9c.6-.1.9.1.9.7v.7Z" />
    </svg>
  );
}
