import logo from "@/assets/railvex-wordmark.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="Railvex Media"
      width={360}
      height={144}
      className={cn("h-12 w-auto rounded-xl", className)}
    />
  );
}
