import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Handshake, ShoppingBag, TrendingUp } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { firstName, saveProfile, useProfile } from "@/lib/profile";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/welcome")({
  head: () => ({
    meta: [
      { title: "Set up your account — Railvex Media" },
      { name: "description", content: "Tell Railvex Media what you create and what you want to achieve." },
      { property: "og:title", content: "Set up your account — Railvex Media" },
      { property: "og:description", content: "Tell Railvex Media what you create and what you want to achieve." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Welcome,
});

const NICHES = [
  "Business & Money",
  "Coaching",
  "Marketing",
  "Health & Fitness",
  "Education",
  "Tech",
  "Art & Design",
  "Beauty & Fashion",
  "Food",
  "Travel",
  "Entertainment",
  "Spirituality",
  "Something else",
];

const GOALS = [
  { id: "Grow my audience", icon: TrendingUp, text: "Get more followers and collect their contact details." },
  { id: "Sell my products", icon: ShoppingBag, text: "Earn from courses, guides, templates or sessions." },
  { id: "Work with brands", icon: Handshake, text: "Keep brand enquiries organised and easy to answer." },
];

const PLANS = [
  {
    id: "Starter",
    monthly: 0,
    yearly: 0,
    features: ["Your own store page", "Lead capture forms", "Basic stats"],
  },
  {
    id: "Pro",
    monthly: 399,
    yearly: 3999,
    features: ["Everything in Starter", "Automatic replies to comments and DMs", "Post scheduler", "Priority support"],
  },
];

const STEPS = 3;

function Welcome() {
  const navigate = useNavigate();
  const { profile } = useProfile();
  const [step, setStep] = useState(1);
  const [niche, setNiche] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [handle, setHandle] = useState("");
  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState("Starter");
  const [yearly, setYearly] = useState(false);

  const canNext = step === 1 ? niche !== "" && handle.trim() !== "" : step === 2 ? goal !== "" : true;
  const name = firstName(profile.name);

  function next() {
    if (step < STEPS) return setStep(step + 1);
    saveProfile({ niche, platform, handle: handle.trim().replace(/^[@/]+/, ""), goal, plan });
    void navigate({ to: "/app" });
  }

  return (
    <main className="relative min-h-screen bg-background px-4 py-8">
      <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden />
      <div className="relative mx-auto max-w-3xl">
        <Logo className="mx-auto h-11" />
        <div className="mt-8 flex gap-2" aria-label={`Step ${step} of ${STEPS}`}>
          {Array.from({ length: STEPS }, (_, i) => (
            <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < step ? "bg-primary" : "bg-secondary")} />
          ))}
        </div>

        <div className="mt-6 rounded-3xl border bg-card p-6 sm:p-10">
          {step === 1 && (
            <div>
              <h1 className="text-3xl font-bold">{name ? `Hi ${name}, what do you create?` : "What do you create?"}</h1>
              <p className="mt-2 text-muted-foreground">We use this to show ideas that suit your kind of content.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {NICHES.map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={niche === n}
                    onClick={() => setNiche(n)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      niche === n ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary/60",
                    )}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <label htmlFor="handle" className="mt-8 block text-sm font-semibold">
                Where can people find you?
              </label>
              <div className="mt-2 flex gap-2">
                <Select value={platform} onValueChange={setPlatform}>
                  <SelectTrigger className="h-12 w-40" aria-label="Platform">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["Instagram", "YouTube", "Facebook"].map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  id="handle"
                  placeholder="your username"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  className="h-12"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1 className="text-3xl font-bold">
                What matters <span className="text-primary">most</span> right now?
              </h1>
              <p className="mt-2 text-muted-foreground">Pick one. You can use everything else later too.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={goal === g.id}
                    onClick={() => setGoal(g.id)}
                    className={cn(
                      "flex flex-col rounded-2xl border p-5 text-left transition-colors",
                      goal === g.id ? "border-primary bg-primary/10" : "hover:border-primary/60",
                    )}
                  >
                    <g.icon className="size-7 text-primary" />
                    <p className="mt-4 font-semibold">{g.id}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{g.text}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h1 className="text-3xl font-bold">Choose your plan</h1>
              <p className="mt-2 text-muted-foreground">No payment is taken now. You can change plans any time.</p>
              <div className="mt-5 inline-flex rounded-full border p-1 text-sm font-medium">
                {[false, true].map((y) => (
                  <button
                    key={String(y)}
                    type="button"
                    aria-pressed={yearly === y}
                    onClick={() => setYearly(y)}
                    className={cn("rounded-full px-4 py-1.5", yearly === y && "bg-primary text-primary-foreground")}
                  >
                    {y ? "Yearly" : "Monthly"}
                  </button>
                ))}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {PLANS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={plan === p.id}
                    onClick={() => setPlan(p.id)}
                    className={cn(
                      "flex flex-col rounded-2xl border p-6 text-left transition-colors",
                      plan === p.id ? "border-primary bg-primary/10" : "hover:border-primary/60",
                    )}
                  >
                    <p className="font-display text-xl font-bold">{p.id}</p>
                    <p className="mt-2 text-3xl font-bold">
                      ₹{(yearly ? p.yearly : p.monthly).toLocaleString("en-IN")}
                      <span className="text-sm font-normal text-muted-foreground">{yearly ? " /year" : " /month"}</span>
                    </p>
                    <ul className="mt-4 space-y-2 text-sm">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Step {step} of {STEPS}
            </p>
            <div className="flex gap-2">
              {step > 1 && (
                <Button variant="ghost" onClick={() => setStep(step - 1)}>
                  <ArrowLeft /> Back
                </Button>
              )}
              <Button onClick={next} disabled={!canNext} className="font-semibold">
                {step === STEPS ? "Open my dashboard" : "Next"} <ArrowRight />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
