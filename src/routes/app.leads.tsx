import { createFileRoute } from "@tanstack/react-router";
import { Search, Zap } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/app/leads")({
  head: () => ({
    meta: [
      { title: "Leads — Railvex Media" },
      { name: "description", content: "Everyone who followed, signed up or bought from you, in one list." },
      { property: "og:title", content: "Leads — Railvex Media" },
      { property: "og:description", content: "Everyone who followed, signed up or bought from you, in one list." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LeadsPage,
});

const GROUPS = [
  { name: "Customers", text: "People who bought something from you" },
  { name: "Followers", text: "People who follow your connected account" },
  { name: "Left at checkout", text: "People who started paying but did not finish" },
];

function LeadsPage() {
  const [query, setQuery] = useState("");
  const groups = GROUPS.filter((g) => g.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div>
      <h1 className="text-4xl font-bold">Leads</h1>
      <p className="mt-2 text-muted-foreground">Every contact you collect shows up here.</p>

      <Tabs defaultValue="groups" className="mt-8">
        <TabsList>
          <TabsTrigger value="groups">Groups ({GROUPS.length})</TabsTrigger>
          <TabsTrigger value="all">All contacts (0)</TabsTrigger>
        </TabsList>
        <TabsContent value="groups" className="mt-5">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label="Search groups"
              placeholder="Search groups"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-11 pl-9"
            />
          </div>
          <ul className="mt-4 space-y-3">
            {groups.map((g) => (
              <li key={g.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border bg-card p-5">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                    <Zap className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{g.name}</p>
                    <p className="truncate text-sm text-muted-foreground">{g.text}</p>
                  </div>
                </div>
                <p className="shrink-0 text-sm text-muted-foreground">0 contacts</p>
              </li>
            ))}
            {groups.length === 0 && <li className="py-8 text-center text-muted-foreground">No group matches your search.</li>}
          </ul>
        </TabsContent>
        <TabsContent value="all" className="mt-5">
          <div className="rounded-2xl border border-dashed p-12 text-center">
            <p className="font-semibold">No contacts yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Share a lead magnet or a product to start your list.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
