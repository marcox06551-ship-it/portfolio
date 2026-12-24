import { cn } from "@/lib/utils";

type EclipseProps = {
  className?: string;
};

/**
 * The signature hero light: a dark disc with a thin crimson rim and a soft
 * outer falloff. Pure CSS radial gradients, no JavaScript and no images.
 */
export function Eclipse({ className }: EclipseProps) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute aspect-square select-none", className)}>
      <div className="eclipse-glow absolute inset-0 rounded-full" />
      <div className="eclipse-disc absolute inset-0 rounded-full" />
    </div>
  );
}
