import { Link, Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  CalendarDays,
  CreditCard,
  Gift,
  Home,
  LogOut,
  Magnet,
  MessageCircle,
  Package,
  Store,
  Users,
} from "lucide-react";

import { Logo } from "@/components/Logo";
import { clearProfile, useProfile } from "@/lib/profile";

export const Route = createFileRoute("/app")({
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  component: AppLayout,
});

const linkClass =
  "flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground [&.active]:bg-primary [&.active]:text-primary-foreground";

function AppLayout() {
  const { profile } = useProfile();
  const navigate = useNavigate();

  function signOut() {
    clearProfile();
    void navigate({ to: "/" });
  }

  return (
    <div className="min-h-screen bg-sidebar md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="flex flex-col gap-1 p-3 md:sticky md:top-0 md:h-screen md:p-4">
        <Logo className="mb-3 h-11 self-start" />
        <nav aria-label="Main" className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
          <Link to="/app" activeOptions={{ exact: true }} className={linkClass}>
            <Home className="size-4" /> Home
          </Link>
          <Link to="/app/leads" className={linkClass}>
            <Users className="size-4" /> Leads
          </Link>
          <Link to="/app/payments" className={linkClass}>
            <CreditCard className="size-4" /> Payments
          </Link>
          <Link to="/app/refer" className={linkClass}>
            <Gift className="size-4" /> Refer & Earn
          </Link>
          <p className="hidden px-3 pt-5 pb-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase md:block">
            Tools
          </p>
          <Link to="/app/store" className={linkClass}>
            <Store className="size-4" /> Store
          </Link>
          <Link to="/app/tools/$tool" params={{ tool: "auto-replies" }} className={linkClass}>
            <MessageCircle className="size-4" /> Auto Replies
          </Link>
          <Link to="/app/tools/$tool" params={{ tool: "products" }} className={linkClass}>
            <Package className="size-4" /> Digital Products
          </Link>
          <Link to="/app/tools/$tool" params={{ tool: "lead-magnets" }} className={linkClass}>
            <Magnet className="size-4" /> Lead Magnets
          </Link>
          <Link to="/app/tools/$tool" params={{ tool: "scheduler" }} className={linkClass}>
            <CalendarDays className="size-4" /> Scheduler
          </Link>
        </nav>
        <div className="mt-auto hidden items-center gap-3 rounded-xl border border-sidebar-border p-3 md:flex">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-bold text-primary-foreground">
            {(profile.name[0] ?? "R").toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{profile.name || "Guest"}</p>
            <p className="text-xs text-muted-foreground">{profile.plan} plan</p>
          </div>
          <button type="button" onClick={signOut} aria-label="Sign out" className="text-muted-foreground hover:text-foreground">
            <LogOut className="size-4" />
          </button>
        </div>
      </aside>
      <main className="min-h-screen bg-background p-5 md:m-3 md:min-h-0 md:rounded-3xl md:border md:p-10">
        <div className="mx-auto max-w-5xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
