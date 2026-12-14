export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="glass-strong glass fixed top-4 left-4 z-[100] -translate-y-24 rounded-full px-4 py-2 text-sm font-medium focus-visible:translate-y-0"
    >
      {label}
    </a>
  );
}
