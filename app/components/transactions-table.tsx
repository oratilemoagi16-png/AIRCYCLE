import { StatusTag } from "./status-tag";

const transactions = [
  {
    id: "#04910",
    customer: "Ryan Korsgaard",
    product: "Ergo Office Chair",
    status: "success" as const,
    qty: 12,
    unit: "$3,450",
    total: "$41,400",
  },
  {
    id: "#04911",
    customer: "Ahmad Septimus",
    product: "Standing Desk Pro",
    status: "success" as const,
    qty: 8,
    unit: "$1,200",
    total: "$9,600",
  },
  {
    id: "#04912",
    customer: "Cristofer Dias",
    product: "Mesh Task Chair",
    status: "pending" as const,
    qty: 3,
    unit: "$450",
    total: "$1,350",
  },
  {
    id: "#04913",
    customer: "Roger Stanton",
    product: "Monitor Arm",
    status: "success" as const,
    qty: 25,
    unit: "$180",
    total: "$4,500",
  },
  {
    id: "#04914",
    customer: "Phillip Stanton",
    product: "Ergo Keyboard",
    status: "refunded" as const,
    qty: 2,
    unit: "$220",
    total: "$440",
  },
];

export function TransactionsTable() {
  return (
    <div className="rounded-2xl border border-nd-border bg-nd-surface p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="font-mono text-label uppercase tracking-wide text-nd-text-secondary">
            RECENT ACTIVITY
          </p>
          <h2 className="mt-1 font-sans text-heading font-medium text-nd-text-display">
            Recent Transactions
          </h2>
        </div>
        <button className="rounded-lg border border-nd-border-visible px-4 py-2 font-mono text-body-sm text-nd-text-secondary transition-colors hover:border-nd-text-secondary hover:text-nd-text-primary">
          VIEW ALL
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-nd-border-visible">
              <th className="pb-3 text-left font-mono text-label uppercase tracking-wide text-nd-text-secondary">
                ID
              </th>
              <th className="pb-3 text-left font-mono text-label uppercase tracking-wide text-nd-text-secondary">
                Customer
              </th>
              <th className="pb-3 text-left font-mono text-label uppercase tracking-wide text-nd-text-secondary">
                Product
              </th>
              <th className="pb-3 text-left font-mono text-label uppercase tracking-wide text-nd-text-secondary">
                Status
              </th>
              <th className="pb-3 text-right font-mono text-label uppercase tracking-wide text-nd-text-secondary">
                Qty
              </th>
              <th className="pb-3 text-right font-mono text-label uppercase tracking-wide text-nd-text-secondary">
                Unit Price
              </th>
              <th className="pb-3 text-right font-mono text-label uppercase tracking-wide text-nd-text-secondary">
                Total
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-nd-border">
            {transactions.map((t) => (
              <tr
                key={t.id}
                className="group transition-colors hover:bg-nd-surface-raised"
              >
                <td className="py-3 pl-3 font-mono text-body-sm text-nd-text-primary group-hover:border-l-2 group-hover:border-l-nd-accent">
                  {t.id}
                </td>
                <td className="py-3 font-sans text-body-sm text-nd-text-primary">
                  {t.customer}
                </td>
                <td className="py-3 font-sans text-body-sm text-nd-text-secondary">
                  {t.product}
                </td>
                <td className="py-3">
                  <StatusTag status={t.status} />
                </td>
                <td className="py-3 text-right font-mono text-body-sm text-nd-text-primary">
                  {t.qty}
                </td>
                <td className="py-3 text-right font-mono text-body-sm text-nd-text-primary">
                  {t.unit}
                </td>
                <td className="py-3 pr-3 text-right font-mono text-body-sm text-nd-text-display">
                  {t.total}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
