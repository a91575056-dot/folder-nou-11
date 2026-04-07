import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) {
  return (
    <div className={cn("space-y-4", align === "center" && "mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? (
        <p className="inline-flex items-center rounded-full border border-[#d6b48d]/35 bg-[#d6b48d]/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-[#d9be9d]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl leading-tight text-[#f8f1e8] sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className="text-base leading-relaxed text-[#c7d0c8] sm:text-lg">{description}</p> : null}
    </div>
  );
}

