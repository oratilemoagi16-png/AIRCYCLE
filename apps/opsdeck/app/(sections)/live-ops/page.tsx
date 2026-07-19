import { MapView } from "@opsdeck/ui";

export default function LiveOpsPage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary">Command center</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Live Ops</h1>
        <p className="mt-2 text-muted-foreground">Monitor active operations and fleet position in real time.</p>
      </div>
      <MapView />
    </section>
  );
}
