// Placeholder business details — replace with the shop's real information.
export const business = {
  name: "Your Shop Name",
  tagline: "Curtains & Home Furnishing",
  city: "Bharatpur, Chitwan, Nepal",
  address: "Shop address, Street name, Bharatpur-__, Chitwan, Nepal",
  phoneDisplay: "+977 98XX-XXXXXX",
  phoneHref: "tel:+97798XXXXXXXX",
  whatsappNumber: "97798XXXXXXXX",
  email: "hello@yourshop.com",
  hours: [
    { days: "Sunday – Friday", time: "10:00 AM – 7:00 PM" },
    { days: "Saturday", time: "Closed / By appointment" },
  ],
};

export function whatsappLink(message = "Hello! I'd like to enquire about your curtains and blinds.") {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function pageHead(title: string, description: string) {
  const full = `${title} | Curtains & Blinds in Bharatpur, Chitwan`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
