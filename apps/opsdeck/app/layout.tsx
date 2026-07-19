import type { Metadata } from "next";
import { AppShell } from "@opsdeck/ui";
import "@opsdeck/ui/globals.css";

export const metadata: Metadata = {
  title: "OpsDeck",
  description: "Operations command center",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
