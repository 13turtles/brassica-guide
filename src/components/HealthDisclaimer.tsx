import { Info } from "lucide-react";

/** Short "not medical advice" notice, shown wherever health claims appear. */
export function HealthDisclaimer({ className = "" }: { className?: string }) {
  return (
    <aside
      className={`flex gap-3 rounded-2xl border border-border/60 bg-card p-4 text-sm leading-relaxed text-muted-foreground ${className}`}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <p>
        <strong className="font-medium text-foreground">Not medical advice.</strong> This site is
        for general information only. It does not replace advice from a doctor or registered
        dietitian — especially if you have a thyroid condition, take blood thinners, or have food
        allergies.
      </p>
    </aside>
  );
}
