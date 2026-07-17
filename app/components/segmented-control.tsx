'use client';

type Option = { label: string; value: string };

export function SegmentedControl({
  options,
  value,
  onChange,
}: {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-nd-border-visible p-1">
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-full px-4 py-1.5 font-mono text-label uppercase tracking-wide transition-colors ${
              isActive
                ? "bg-nd-text-display text-nd-black"
                : "text-nd-text-secondary hover:text-nd-text-primary"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
