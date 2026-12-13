import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/PageIntro";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("Gallery", "Interior inspiration: curtain styles, blinds and installations for homes and offices."),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageIntro eyebrow="Gallery" title="Styles & installations for every room">
        A look at the curtain and blind styles we can create for your home or office.
      </PageIntro>
      <section className="container-site py-14 sm:py-20"><GalleryGrid /></section>
    </>
  );
}
