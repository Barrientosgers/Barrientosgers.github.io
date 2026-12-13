/** Milliseconds as mm:ss. Minutes keep counting past 59. */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const minutes = String(Math.floor(total / 60)).padStart(2, '0');
  const seconds = String(total % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

/** Fills every [data-time-on-site] element with the time since the page was opened. */
export function startClocks(): void {
  const clocks = document.querySelectorAll('[data-time-on-site]');
  const tick = () => {
    // performance.now() counts from the moment the page started loading.
    const time = formatDuration(performance.now());
    clocks.forEach((clock) => (clock.textContent = time));
  };
  tick();
  setInterval(tick, 1000);
}
