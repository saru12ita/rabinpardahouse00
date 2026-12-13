import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import { SectionHeading } from "@/components/site/PageIntro";
import { ProductGrid } from "@/components/site/ProductCard";
import { ServiceList } from "@/components/site/Services";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { ContactDetails } from "@/components/site/ContactDetails";
import { products } from "@/lib/catalog";
import { business, pageHead } from "@/lib/site";

// The home route ships no og:image, so hosting can inject the project's social preview.
export const Route = createFileRoute("/")({
  head: () => pageHead("Curtains & Home Furnishing", "Premium curtains, blackout and sheer curtains, window blinds and custom installation in Bharatpur, Chitwan, Nepal."),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden md:min-h-[calc(100svh-5rem)] md:items-center">
        <img src={hero} alt="Living room with flowing beige linen curtains" fetchPriority="high" width={1920} height={1080} className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_center]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-espresso/85 via-espresso/40 to-espresso/5 md:bg-linear-to-r md:from-espresso/75 md:via-espresso/35 md:to-transparent" />
        <div className="container-site py-14 text-espresso-foreground sm:py-20">
          <p className="text-[0.7rem] uppercase tracking-[0.3em] text-espresso-foreground/80">Curtains & Blinds · {business.city}</p>
          <h1 className="mt-5 max-w-3xl text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl 2xl:text-8xl">
            Transform Your Windows, <em className="text-sand">Elevate Your Home.</em>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-espresso-foreground/85 sm:text-lg">
            Elegant curtains, window blinds and custom furnishing — measured, stitched and installed for homes and offices across Chitwan.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/products" className="inline-flex h-12 items-center justify-center gap-2 bg-cream px-8 text-sm tracking-wide text-espresso hover:bg-background">
              Explore Products <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="inline-flex h-12 items-center justify-center border border-espresso-foreground/70 px-8 text-sm tracking-wide text-espresso-foreground hover:bg-espresso-foreground/10">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="container-site py-16 sm:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Products" title="Our collection">Curtains, blinds and accessories for every room and every style.</SectionHeading>
          <Link to="/products" className="inline-flex items-center gap-2 py-2 text-sm text-primary underline-offset-4 hover:underline">View all products <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 sm:mt-14"><ProductGrid products={products} /></div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Customisation Services" title="Tailored to your space">From measuring your windows to the final fitting, we take care of every detail.</SectionHeading>
          <div className="mt-10 sm:mt-14"><ServiceList /></div>
        </div>
      </section>

      <section className="container-site py-16 sm:py-24">
        <SectionHeading eyebrow="Gallery" title="Inspiration for your interiors" />
        <div className="mt-10 sm:mt-14"><GalleryGrid limit={6} /></div>
        <Link to="/gallery" className="mt-4 inline-flex items-center gap-2 py-2 text-sm text-primary underline-offset-4 hover:underline">See full gallery <ArrowRight className="h-4 w-4" /></Link>
      </section>

      <section className="bg-espresso text-espresso-foreground">
        <div className="container-site grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <img src={about} alt="Fabric samples and measuring tape" loading="lazy" width={1200} height={900} className="aspect-[4/3] w-full object-cover" />
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.28em] text-espresso-foreground/60">About Us</p>
            <h2 className="mt-3 text-3xl leading-tight sm:text-4xl lg:text-5xl">Quality, design & care for every home</h2>
            <p className="mt-5 leading-relaxed text-espresso-foreground/75">
              We are a local curtain and home furnishing shop in {business.city}. We help you choose the right fabrics and styles, and we stand behind the quality of every piece we make and install.
            </p>
            <Link to="/about" className="mt-8 inline-flex h-12 items-center border border-espresso-foreground/60 px-7 text-sm tracking-wide hover:bg-espresso-foreground/10">Learn More</Link>
          </div>
        </div>
      </section>

      <section className="container-site py-16 sm:py-24">
        <SectionHeading eyebrow="Contact" title="Visit or message us" />
        <div className="mt-10 sm:mt-14"><ContactDetails /></div>
      </section>
    </>
  );
}
