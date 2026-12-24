import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, description, className, id }: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-muted-secondary uppercase">
        <span aria-hidden="true" className="h-px w-6 bg-accent" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-4 text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.05] font-bold tracking-[-0.03em] text-foreground"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-[17px]">{description}</p>
      ) : null}
    </Reveal>
  );
}
