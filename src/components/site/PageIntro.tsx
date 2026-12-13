import type { ReactNode } from "react";

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="bg-cream">
      <div className="container-site py-14 sm:py-20 lg:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">{title}</h2>
      {children && <p className="mt-4 leading-relaxed text-muted-foreground">{children}</p>}
    </div>
  );
}
