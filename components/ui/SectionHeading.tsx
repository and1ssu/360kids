import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  eyebrowClassName?: string;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  eyebrowClassName,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "mb-3 inline-block rounded-full px-3 py-1 text-sm font-extrabold uppercase tracking-wide",
            eyebrowClassName ?? "bg-grape-100 text-grape-700"
          )}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-balance font-display text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-lg text-ink/70">{subtitle}</p>
      ) : null}
    </div>
  );
}
