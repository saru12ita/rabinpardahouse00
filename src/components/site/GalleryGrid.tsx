import { gallery } from "@/lib/catalog";

export function GalleryGrid({ limit }: { limit?: number }) {
  const items = limit ? gallery.slice(0, limit) : gallery;
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-6">
      {items.map((g) => (
        <figure key={g.caption} className="mb-4 break-inside-avoid lg:mb-6">
          <img src={g.image} alt={g.caption} loading="lazy" className="h-auto w-full" />
          <figcaption className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{g.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
