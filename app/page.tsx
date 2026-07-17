import { Sidebar } from "@/app/components/sidebar";
import { Header } from "@/app/components/header";
import { KpiCard, type KpiCardProps } from "@/app/components/kpi-card";
import { SalesTrendChart } from "@/app/components/sales-trend-chart";
import { RevenueBreakdownChart } from "@/app/components/revenue-breakdown-chart";
import { TransactionsTable } from "@/app/components/transactions-table";

const kpis: KpiCardProps[] = [
  {
    label: "Total Revenue",
    value: "$20,320",
    unit: "USD",
    trend: "+0.94%",
    trendUp: true,
    segments: 7,
    filled: 5,
  },
  {
    label: "Total Orders",
    value: "10,320",
    unit: "Orders",
    trend: "+2.15%",
    trendUp: true,
    segments: 7,
    filled: 4,
  },
  {
    label: "New Customers",
    value: "4,305",
    unit: "Users",
    trend: "-0.40%",
    trendUp: false,
    segments: 7,
    filled: 3,
  },
  {
    label: "Conversion Rate",
    value: "68.5",
    unit: "%",
    trend: "+1.20%",
    trendUp: true,
    segments: 10,
    filled: 6,
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen bg-nd-black">
      <Sidebar />
      <main className="ml-72 flex-1 p-8">
        <Header />

        <section className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <KpiCard key={kpi.label} {...kpi} />
          ))}
        </section>

        <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SalesTrendChart />
          </div>
          <div className="lg:col-span-1">
            <RevenueBreakdownChart />
          </div>
        </section>

        <section>
          <TransactionsTable />
        </section>
      </main>
    </div>
  );
}
