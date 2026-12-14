/** Fixed, decorative backdrop behind every page: layered gradient + slowly drifting shapes. */
export function AmbientBackground() {
  return (
    <div aria-hidden className="ambient">
      <div className="ambient-blob" />
      <div className="ambient-blob" />
      <div className="ambient-blob" />
      <div className="ambient-blob" />
      <div className="ambient-grain" />
    </div>
  );
}
