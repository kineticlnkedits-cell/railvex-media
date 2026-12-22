import { createFileRoute } from "@tanstack/react-router";
import { Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/lib/profile";

export const Route = createFileRoute("/app/refer")({
  head: () => ({
    meta: [
      { title: "Refer & Earn — Railvex Media" },
      { name: "description", content: "Invite other creators to Railvex Media with your personal link." },
      { property: "og:title", content: "Refer & Earn — Railvex Media" },
      { property: "og:description", content: "Invite other creators to Railvex Media with your personal link." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReferPage,
});

const STEPS = [
  ["Share your link", "Send it to creator friends or post it anywhere."],
  ["They join Railvex", "Anyone who signs up through your link is counted as your referral."],
  ["You get rewarded", "Your reward is added when they take a paid plan."],
];

const FAQS = [
  ["How do I see who joined?", "Everyone who signs up with your link is listed on this page."],
  ["Is there a limit on invites?", "No. Invite as many creators as you like."],
  ["Does my link expire?", "No, your link keeps working as long as your account is open."],
];

function ReferPage() {
  const { profile } = useProfile();
  const [link, setLink] = useState("");

  useEffect(() => {
    const code = (profile.handle || profile.phone.slice(-6) || "creator").toLowerCase();
    setLink(`${window.location.origin}/?ref=${encodeURIComponent(code)}`);
  }, [profile.handle, profile.phone]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      toast.success("Link copied");
    } catch {
      toast.error("Could not copy. Select the link and copy it by hand.");
    }
  }

  return (
    <div>
      <h1 className="text-4xl font-bold">Refer & Earn</h1>
      <p className="mt-2 text-muted-foreground">Bring other creators along and get rewarded.</p>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <section className="rounded-2xl border bg-card p-6">
          <dl className="grid grid-cols-3 gap-3">
            {["Today", "Last 7 days", "All time"].map((label) => (
              <div key={label} className="rounded-xl bg-secondary p-4">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-display text-2xl font-bold">₹0</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm font-semibold">Your personal link</p>
          <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <p className="truncate rounded-xl border px-4 py-3 text-sm text-muted-foreground" data-testid="referral-link">
              {link}
            </p>
            <Button onClick={copy} className="h-auto font-semibold">
              <Copy /> Copy
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Creators referred: 0</p>
        </section>

        <section className="rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-bold">How it works</h2>
          <ol className="mt-4 space-y-4">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <h2 className="mt-10 text-xl font-bold">Common questions</h2>
      <Accordion type="single" collapsible className="mt-2">
        {FAQS.map(([q, a]) => (
          <AccordionItem key={q} value={q ?? ""}>
            <AccordionTrigger>{q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
