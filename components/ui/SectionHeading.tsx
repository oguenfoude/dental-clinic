import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 lg:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      {kicker && (
        <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-forest">
          {kicker}
        </span>
      )}
      <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-ink mb-4">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-lg text-ink-muted leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}