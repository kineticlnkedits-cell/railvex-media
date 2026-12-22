import { Link, createFileRoute, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { CalendarDays, Magnet, MessageCircle, Package, type LucideIcon } from "lucide-react";
import { toast } from "sonner";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { getTool } from "@/lib/tools";

const ICONS: Record<string, LucideIcon> = {
  message: MessageCircle,
  package: Package,
  magnet: Magnet,
  calendar: CalendarDays,
};

export const Route = createFileRoute("/app/tools/$tool")({
  loader: ({ params }) => {
    const tool = getTool(params.tool);
    if (!tool) throw notFound();
    return tool;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — Railvex Media` : "Tool — Railvex Media";
    const description = loaderData?.summary ?? "A Railvex Media tool for creators.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold">We could not find that tool</h1>
      <Link to="/app" className="mt-4 inline-block text-primary underline">
        Back to Home
      </Link>
    </div>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <p role="alert" className="py-16 text-center text-destructive">
      {error instanceof Error ? error.message : "Something went wrong."}
    </p>
  ),
  component: ToolPage,
});

function ToolPage() {
  const tool = Route.useLoaderData();
  const Icon = ICONS[tool.icon] ?? Package;

  return (
    <div>
      <span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
        <Icon className="size-7" />
      </span>
      <p className="mt-5 text-sm font-semibold text-primary">{tool.name}</p>
      <h1 className="mt-1 max-w-2xl text-4xl font-bold text-balance">{tool.headline}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{tool.summary}</p>
      <Button
        size="lg"
        className="mt-6 font-semibold"
        onClick={() => toast(`${tool.name} is not switched on yet. We will let you know when it is ready.`)}
      >
        Get started
      </Button>

      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        {tool.points.map((p) => (
          <div key={p.title} className="rounded-2xl border bg-card p-5">
            <p className="font-semibold">{p.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-bold">Common questions</h2>
      <Accordion type="single" collapsible className="mt-2">
        {tool.faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q}>
            <AccordionTrigger>{f.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
