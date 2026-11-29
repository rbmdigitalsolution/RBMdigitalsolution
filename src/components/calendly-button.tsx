import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export function CalendlyButton({
  label = "Book a Discovery Call",
  variant = "default",
  size = "default",
  className,
}: {
  label?: string;
  variant?: "default" | "outline" | "ghost" | "dark";
  size?: "sm" | "default" | "lg";
  className?: string;
}) {
  return (
    <a
      href={siteConfig.calendlyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant, size }), "w-full justify-center sm:w-auto", className)}
    >
      {label}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
