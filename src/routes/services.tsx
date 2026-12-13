import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/PageIntro";
import { ServiceList } from "@/components/site/Services";
import { pageHead } from "@/lib/site";
import about from "@/assets/about.jpg";

export const Route = createFileRoute("/services")({
  head: () => pageHead("Customisation Services", "Custom curtain measurements, fabric selection, stitching, installation and consultation for homes and offices in Chitwan."),
  component: ServicesPage,
});

const steps = ["Consultation & site visit", "Measurement of every window", "Fabric & style selection", "Tailored stitching", "Professional installation"];

function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Customisation Services" title="Made to measure, from first visit to final fitting">
        We handle the whole process so your curtains and blinds fit beautifully and work perfectly.
      </PageIntro>
      <section className="container-site py-14 sm:py-20"><ServiceList /></section>
      <section className="bg-cream">
        <div className="container-site grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <img src={about} alt="Fabric swatches and measuring tape on a worktable" loading="lazy" width={1200} height={900} className="aspect-[4/3] w-full object-cover" />
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl">Five simple steps</h2>
            <ol className="mt-8 space-y-4">
              {steps.map((s, i) => (
                <li key={s} className="flex items-baseline gap-5 border-b border-border pb-4">
                  <span className="font-serif text-2xl text-accent">0{i + 1}</span>
                  <span className="text-foreground">{s}</span>
                </li>
              ))}
            </ol>
            <Link to="/contact" className="mt-8 inline-flex h-12 items-center bg-primary px-7 text-sm tracking-wide text-primary-foreground hover:bg-primary/90">Book a Consultation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
