import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BarChart3, MessageCircleHeart, ShoppingBag } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isValidEmail, isValidPhone, saveProfile } from "@/lib/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Railvex Media — Grow your audience and sell what you make" },
      {
        name: "description",
        content:
          "Create your free Railvex Media account: one place for creators to capture leads, reply automatically and sell digital products.",
      },
      { property: "og:title", content: "Railvex Media — Grow your audience and sell what you make" },
      {
        property: "og:description",
        content: "One place for creators to capture leads, reply automatically and sell digital products.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignUp,
});

const PERKS = [
  { icon: MessageCircleHeart, title: "Never miss a comment", text: "Automatic replies send your link to everyone who asks." },
  { icon: ShoppingBag, title: "Sell in minutes", text: "Courses, guides and sessions with a simple pay page." },
  { icon: BarChart3, title: "Know your people", text: "Every lead and payment in one tidy place." },
];

function SignUp() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Please enter your full name.");
    if (!isValidPhone(phone)) return setError("Please enter a valid 10-digit mobile number.");
    if (!isValidEmail(email)) return setError("Please enter a valid email address.");
    setError("");
    saveProfile({ name: name.trim(), phone: phone.trim(), email: email.trim() });
    void navigate({ to: "/welcome" });
  }

  return (
    <main className="relative grid min-h-screen bg-background lg:grid-cols-[1.1fr_1fr]">
      <div className="pointer-events-none absolute inset-0 bg-glow" aria-hidden />
      <section className="relative flex flex-col justify-between gap-12 p-8 lg:p-14">
        <Logo className="self-start" />
        <div className="max-w-xl">
          <p className="mb-4 inline-flex rounded-full border border-primary/40 px-3 py-1 text-xs font-semibold tracking-wide text-primary uppercase">
            For creators
          </p>
          <h1 className="text-4xl leading-[1.05] font-bold text-balance sm:text-6xl">
            Turn your followers into a <span className="text-primary">real business.</span>
          </h1>
          <ul className="mt-10 space-y-5">
            {PERKS.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <p.icon className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-sm text-muted-foreground">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-muted-foreground">© Railvex Media</p>
      </section>

      <section className="relative flex items-center justify-center p-6 lg:p-14">
        <form
          onSubmit={submit}
          noValidate
          className="w-full max-w-md rounded-3xl border bg-card p-8 shadow-glow sm:p-10"
        >
          <h2 className="text-3xl font-bold">Create your account</h2>
          <p className="mt-2 text-sm text-muted-foreground">Free to start. Takes less than a minute.</p>

          <div className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Mobile number</Label>
              <div className="flex gap-2">
                <span className="grid h-12 place-items-center rounded-md border border-input px-3 text-sm text-muted-foreground">
                  +91
                </span>
                <Input
                  id="phone"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  className="h-12"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12" />
            </div>
          </div>

          {error ? (
            <p role="alert" className="mt-4 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <Button type="submit" size="lg" className="mt-8 h-12 w-full text-base font-semibold">
            Get started free
          </Button>
        </form>
      </section>
    </main>
  );
}
