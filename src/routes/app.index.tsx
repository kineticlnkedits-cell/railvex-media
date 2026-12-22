import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MessageCircle, Package, Store } from "lucide-react";

import { firstName, useProfile } from "@/lib/profile";

export const Route = createFileRoute("/app/")({
  head: () => ({
    meta: [
      { title: "Home — Railvex Media" },
      { name: "description", content: "Your Railvex Media dashboard: leads, earnings and next steps." },
      { property: "og:title", content: "Home — Railvex Media" },
      { property: "og:description", content: "Your Railvex Media dashboard: leads, earnings and next steps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

const cardClass = "group flex items-start gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/60";

function HomePage() {
  const { profile } = useProfile();
  const name = firstName(profile.name);

  return (
    <div>
      <p className="text-sm font-semibold text-primary">{profile.goal || "Welcome"}</p>
      <h1 className="mt-1 text-4xl font-bold">{name ? `Good to see you, ${name}.` : "Good to see you."}</h1>
      <p className="mt-2 text-muted-foreground">Here is where things stand and what to do next.</p>

      <dl className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          ["Leads", "0"],
          ["Earnings", "₹0"],
          ["Products", "0"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border bg-card p-5">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-display text-3xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-10 text-xl font-bold">Start here</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Link to="/app/store" className={cardClass}>
          <Store className="size-6 shrink-0 text-primary" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Set up your store page</p>
            <p className="text-sm text-muted-foreground">Add your name and a short bio.</p>
          </div>
          <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
        </Link>
        <Link to="/app/tools/$tool" params={{ tool: "products" }} className={cardClass}>
          <Package className="size-6 shrink-0 text-primary" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Add your first product</p>
            <p className="text-sm text-muted-foreground">A guide, a course or a paid session.</p>
          </div>
          <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
        </Link>
        <Link to="/app/tools/$tool" params={{ tool: "auto-replies" }} className={cardClass}>
          <MessageCircle className="size-6 shrink-0 text-primary" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Switch on automatic replies</p>
            <p className="text-sm text-muted-foreground">Send your link to everyone who comments.</p>
          </div>
          <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
        </Link>
        <Link to="/app/tools/$tool" params={{ tool: "scheduler" }} className={cardClass}>
          <CalendarDays className="size-6 shrink-0 text-primary" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Plan this week's posts</p>
            <p className="text-sm text-muted-foreground">Pick the days and let them go out on time.</p>
          </div>
          <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
        </Link>
      </div>
    </div>
  );
}
