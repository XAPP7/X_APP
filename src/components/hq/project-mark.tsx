/** The mark laid over every project's artwork. Private projects (no public progress) say so. */
export function ProjectMark({ isPrivate }: { isPrivate: boolean }) {
  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <span
        lang="fr"
        className="display border-red bg-void/85 border-2 px-5 py-3 text-[clamp(1.5rem,3vw,2.5rem)] leading-none whitespace-nowrap"
      >
        {isPrivate ? "Privé" : "En cours"}
      </span>
    </span>
  );
}
