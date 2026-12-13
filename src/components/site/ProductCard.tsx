import { MessageCircle } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col bg-card">
      <div className="aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          width={800}
          height={1000}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-2xl text-foreground">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        <a
          href={whatsappLink(`Hello! I'd like to enquire about ${product.name}.`)}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex h-11 items-center justify-center gap-2 border border-primary px-5 text-sm tracking-wide text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <MessageCircle className="h-4 w-4" /> Enquire Now
        </a>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
