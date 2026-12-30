/** How far along a project is: the figure, and a bar that fills to it. */
export function ProjectProgress({ value }: { value: number }) {
  return (
    <div className="mt-12 lg:mt-16">
      <div className="flex items-end justify-between gap-4">
        <p id="progress-label" className="text-ash">
          Progress
        </p>
        <p className="display text-red text-[clamp(3rem,9vw,7rem)]">{value}%</p>
      </div>
      <div
        role="progressbar"
        aria-labelledby="progress-label"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        className="progress-ticks mt-4 h-8 bg-line"
      >
        <div className="progress-fill bg-red h-full" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
