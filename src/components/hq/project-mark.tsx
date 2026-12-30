/** The mark laid over every project's artwork. No public progress means private; 100 means done. */
export function ProjectMark({ progress }: { progress: number | null }) {
  const label = progress === null ? "Privé" : progress === 100 ? "Terminé" : "En cours";

  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <span
        lang="fr"
        className="display border-red bg-void/85 border-2 px-5 py-3 text-[clamp(1.5rem,3vw,2.5rem)] leading-none whitespace-nowrap"
      >
        {label}
      </span>
    </span>
  );
}
