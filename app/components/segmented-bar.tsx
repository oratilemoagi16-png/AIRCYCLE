export function SegmentedBar({
  segments,
  filled,
}: {
  segments: number;
  filled: number;
}) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: segments }).map((_, i) => (
        <div
          key={i}
          className={`h-2 flex-1 rounded-sm ${
            i < filled ? "bg-nd-text-display" : "bg-nd-border"
          }`}
        />
      ))}
    </div>
  );
}
