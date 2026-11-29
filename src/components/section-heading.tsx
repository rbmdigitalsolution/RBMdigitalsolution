import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">{eyebrow}</p>
      <h2 className={cn("mt-3 text-2xl leading-tight font-bold tracking-tight text-text-primary sm:text-4xl", titleClassName)}>
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
