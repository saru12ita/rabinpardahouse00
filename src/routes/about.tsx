import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/PageIntro";
import { business, pageHead } from "@/lib/site";
import about from "@/assets/about.jpg";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "A local curtain and home furnishing shop in Bharatpur, Chitwan focused on quality, design and customer satisfaction."),
  component: AboutPage,
});

const values = [
  { title: "Quality", text: "Carefully chosen fabrics, sturdy hardware and neat stitching made to last." },
  { title: "Design", text: "Styles and colours selected to suit modern and traditional Nepali homes alike." },
  { title: "Customer Satisfaction", text: "Honest advice, clear pricing and care at every step, from measuring to fitting." },
];

function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About Us" title="Your local partner for beautiful windows">
        {business.name} is a curtain and home furnishing shop in {business.city}, helping families and businesses dress their windows with care.
      </PageIntro>
      <section className="container-site grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <img src={about} alt="Fabric samples in our shop" loading="lazy" width={1200} height={900} className="aspect-[4/3] w-full object-cover" />
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <p>[Placeholder] Add your shop's story here — when you started, what you specialise in and what makes your work special.</p>
          <p>We offer ready-made and made-to-measure curtains, blinds and accessories, along with measurement, stitching and installation services for homes and offices.</p>
          <Link to="/contact" className="!mt-8 inline-flex h-12 items-center bg-primary px-7 text-sm tracking-wide text-primary-foreground hover:bg-primary/90">Visit or Contact Us</Link>
        </div>
      </section>
      <section className="bg-espresso text-espresso-foreground">
        <div className="container-site grid gap-10 py-14 sm:py-20 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title}>
              <h2 className="text-3xl">{v.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-espresso-foreground/75">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
