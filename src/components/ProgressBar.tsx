import { useScrollProgress } from '../hooks/useScrollProgress';

/** Fixed 3px reading-progress bar at the top of the viewport. */
export function ProgressBar() {
  const progress = useScrollProgress();
  return (
    <div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[100] h-[3px] rounded-r-sm bg-accent"
      style={{ width: `${progress}%` }}
    />
  );
}
