import { ReactNode } from "react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  children?: ReactNode;
  centered?: boolean;
  /** Optional decorative background (e.g. <HeroMosaic />). */
  background?: ReactNode;
}

export function HeroSection({
  title,
  subtitle,
  children,
  centered = true,
  background,
}: HeroSectionProps) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-background via-background to-sage/10 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {background}
      <div className={`mx-auto max-w-4xl ${centered ? "text-center" : "text-left"}`}>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p
          className={`mx-auto mt-5 max-w-2xl text-lg leading-relaxed ${
            background ? "text-foreground/80" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
