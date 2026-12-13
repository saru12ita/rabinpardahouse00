import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/PageIntro";
import { ProductGrid } from "@/components/site/ProductCard";
import { products } from "@/lib/catalog";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/products")({
  head: () => pageHead("Products", "Curtains, blackout and sheer curtains, window blinds, roller blinds and curtain accessories in Bharatpur, Chitwan."),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <PageIntro eyebrow="Our Collection" title="Curtains, blinds & finishing touches">
        Every piece can be made to your window's exact measurements. Tap “Enquire Now” on any product to ask about fabrics, colours and prices.
      </PageIntro>
      <section className="container-site py-14 sm:py-20">
        <ProductGrid products={products} />
      </section>
    </>
  );
}
