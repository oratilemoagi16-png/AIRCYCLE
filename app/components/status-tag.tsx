type Status = "success" | "pending" | "refunded";

const statusClasses: Record<Status, string> = {
  success: "border-nd-success/30 text-nd-success",
  pending: "border-nd-warning/30 text-nd-warning",
  refunded: "border-nd-accent/30 text-nd-accent",
};

const statusLabels: Record<Status, string> = {
  success: "SUCCESS",
  pending: "PENDING",
  refunded: "REFUNDED",
};

export function StatusTag({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 font-mono text-caption uppercase tracking-wide ${statusClasses[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
