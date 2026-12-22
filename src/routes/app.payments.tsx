import { createFileRoute } from "@tanstack/react-router";
import { Wallet } from "lucide-react";

export const Route = createFileRoute("/app/payments")({
  head: () => ({
    meta: [
      { title: "Payments — Railvex Media" },
      { name: "description", content: "Track what you earned and what has been paid out to you." },
      { property: "og:title", content: "Payments — Railvex Media" },
      { property: "og:description", content: "Track what you earned and what has been paid out to you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PaymentsPage,
});

function PaymentsPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold">Payments</h1>
      <p className="mt-2 text-muted-foreground">Your earnings and payouts in one place.</p>

      <dl className="mt-8 grid gap-3 sm:grid-cols-3">
        {["Earned this month", "Waiting for payout", "Paid out"].map((label) => (
          <div key={label} className="rounded-2xl border bg-card p-5">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-display text-3xl font-bold">₹0</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 rounded-2xl border border-dashed p-12 text-center">
        <Wallet className="mx-auto size-8 text-primary" />
        <p className="mt-3 font-semibold">No payments yet</p>
        <p className="mt-1 text-sm text-muted-foreground">When someone buys from you, the payment appears here.</p>
      </div>
    </div>
  );
}
