import { CheckCircle2 } from "lucide-react";
import type { Benefit } from "@/data/vegetables";

interface BenefitListProps {
  benefits: Benefit[];
}

export function BenefitList({ benefits }: BenefitListProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {benefits.map((benefit) => (
        <li
          key={benefit.title}
          className="flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <div>
            <h4 className="font-display font-semibold text-foreground">
              {benefit.title}
            </h4>
            <p className="mt-1 text-sm text-muted-foreground">
              {benefit.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
