import { Link } from "@tanstack/react-router";
import { business, navItems, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-espresso-foreground">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="lg:col-span-2">
          <p className="font-serif text-3xl">{business.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-espresso-foreground/70">
            Curtains, blinds and home furnishing for homes and offices in {business.city}.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-espresso-foreground/60">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-1">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="inline-block py-1.5 text-sm hover:underline">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 text-sm">
          <p className="text-xs uppercase tracking-[0.25em] text-espresso-foreground/60">Visit us</p>
          <p className="mt-4 leading-relaxed text-espresso-foreground/80">{business.address}</p>
          <a href={business.phoneHref} className="mt-3 inline-block py-1 hover:underline">{business.phoneDisplay}</a>
          <br />
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-block py-1 hover:underline">
            WhatsApp enquiry
          </a>
        </div>
      </div>
      <div className="border-t border-espresso-foreground/15">
        <p className="container-site py-6 text-xs text-espresso-foreground/60">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
