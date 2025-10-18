import React from "react";

const COLOR_STOPS = [
  "bg-red-500",
  "bg-orange-500",
  "bg-yellow-400",
  "bg-green-500",
  "bg-blue-500",
];

const getColorForProgress = (progress) => {
  if (progress <= 0) return COLOR_STOPS[0];
  const index = Math.min(
    COLOR_STOPS.length - 1,
    Math.floor(progress * COLOR_STOPS.length)
  );
  return COLOR_STOPS[index];
};

const ReadingProgress = ({ progress }) => {
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const colorClass = getColorForProgress(clampedProgress);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 flex w-3 items-end"
    >
      <div className="relative h-full w-full overflow-hidden rounded-l-full bg-slate-800/60">
        <div
          className={`${colorClass} absolute bottom-0 left-0 w-full transition-all duration-200`}
          style={{ height: `${clampedProgress * 100}%` }}
        />
      </div>
    </div>
  );
};

export default ReadingProgress;
