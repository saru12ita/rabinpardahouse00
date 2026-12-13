import type { ReactNode } from "react";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { business, whatsappLink } from "@/lib/site";

export function ContactDetails() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="min-w-0 space-y-8">
        <Item icon={Phone} label="Phone">
          <a href={business.phoneHref} className="text-lg text-foreground hover:underline">{business.phoneDisplay}</a>
        </Item>
        <Item icon={MapPin} label="Shop address">
          <p className="text-foreground">{business.address}</p>
        </Item>
        <Item icon={Clock} label="Opening hours">
          <ul className="space-y-1 text-foreground">
            {business.hours.map((h) => (
              <li key={h.days} className="flex flex-wrap justify-between gap-x-6"><span>{h.days}</span><span className="text-muted-foreground">{h.time}</span></li>
            ))}
          </ul>
        </Item>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center gap-2 bg-primary px-5 text-sm tracking-wide text-primary-foreground hover:bg-primary/90">
            <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
          </a>
          <a href={business.phoneHref} className="inline-flex h-12 items-center justify-center gap-2 border border-primary px-5 text-sm tracking-wide text-primary hover:bg-primary hover:text-primary-foreground">
            <Phone className="h-4 w-4" /> Call Us
          </a>
        </div>
      </div>
      <div className="flex min-h-64 sm:aspect-[4/3] flex-col items-center justify-center gap-3 border border-dashed border-ring bg-sand/40 p-6 text-center">
        <MapPin className="h-8 w-8 text-accent" strokeWidth={1.4} />
        <p className="font-serif text-2xl text-foreground">Google Maps location</p>
        <p className="max-w-xs text-sm text-muted-foreground">Map placeholder — the shop's Google Maps embed will appear here.</p>
      </div>
    </div>
  );
}

function Item({ icon: Icon, label, children }: { icon: typeof Phone; label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
      <span className="flex h-11 w-11 items-center justify-center bg-cream"><Icon className="h-5 w-5 text-primary" strokeWidth={1.5} /></span>
      <div className="min-w-0">
        <p className="eyebrow">{label}</p>
        <div className="mt-1.5">{children}</div>
      </div>
    </div>
  );
}
