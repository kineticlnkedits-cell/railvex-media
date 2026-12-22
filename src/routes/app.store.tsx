import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveProfile, useProfile } from "@/lib/profile";

export const Route = createFileRoute("/app/store")({
  head: () => ({
    meta: [
      { title: "Store — Railvex Media" },
      { name: "description", content: "Set the name and bio people see on your Railvex Media store page." },
      { property: "og:title", content: "Store — Railvex Media" },
      { property: "og:description", content: "Set the name and bio people see on your Railvex Media store page." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: StorePage,
});

const BIO_LIMIT = 120;

function StorePage() {
  const { profile, ready } = useProfile();
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    if (!ready) return;
    setName(profile.storeName || profile.name);
    setBio(profile.storeBio);
  }, [ready, profile.storeName, profile.storeBio, profile.name]);

  function save() {
    saveProfile({ storeName: name.trim(), storeBio: bio.trim() });
    toast.success("Store details saved");
  }

  return (
    <div>
      <h1 className="text-4xl font-bold">Store</h1>
      <p className="mt-2 text-muted-foreground">This is what visitors see first. Make it yours.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_18rem]">
        <section className="space-y-5 rounded-2xl border bg-card p-6">
          <div className="space-y-2">
            <Label htmlFor="store-name">Display name</Label>
            <Input id="store-name" value={name} onChange={(e) => setName(e.target.value)} className="h-12" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="store-bio">Bio</Label>
            <Textarea
              id="store-bio"
              rows={4}
              maxLength={BIO_LIMIT}
              placeholder="Tell visitors what you do in a line or two."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
            <p className="text-right text-xs text-muted-foreground">
              {bio.length}/{BIO_LIMIT}
            </p>
          </div>
          <Button onClick={save} disabled={name.trim() === ""} className="font-semibold">
            Save
          </Button>
        </section>

        <section aria-label="Preview" className="rounded-[2rem] border-4 border-secondary bg-sidebar p-6 text-center">
          <span className="mx-auto grid size-20 place-items-center rounded-full bg-primary font-display text-3xl font-bold text-primary-foreground">
            {(name.trim()[0] ?? "R").toUpperCase()}
          </span>
          <p className="mt-4 font-display text-lg font-bold break-words" data-testid="store-preview-name">
            {name.trim() || "Your name"}
          </p>
          <p className="mt-1 text-sm break-words text-muted-foreground">{bio.trim() || "Your bio appears here."}</p>
          <div className="mt-6 space-y-2">
            <div className="h-10 rounded-xl bg-secondary" />
            <div className="h-10 rounded-xl bg-secondary" />
          </div>
        </section>
      </div>
    </div>
  );
}
