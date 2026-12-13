import curtains from "@/assets/curtains.jpg";
import blackout from "@/assets/blackout.jpg";
import sheer from "@/assets/sheer.jpg";
import blinds from "@/assets/blinds.jpg";
import roller from "@/assets/roller.jpg";
import accessories from "@/assets/accessories.jpg";
import hero from "@/assets/hero.jpg";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";

export type Product = { slug: string; name: string; description: string; image: string; alt: string };

export const products: Product[] = [
  { slug: "curtains", name: "Curtains", description: "Elegant pleated and eyelet curtains in a wide choice of fabrics, colours and textures.", image: curtains, alt: "Pleated cream curtains in a bedroom" },
  { slug: "blackout", name: "Blackout Curtains", description: "Thick, light-blocking fabrics for restful bedrooms, cooler rooms and full privacy.", image: blackout, alt: "Taupe blackout curtains drawn in a bedroom" },
  { slug: "sheer", name: "Sheer Curtains", description: "Soft, airy voiles that let daylight in while adding a gentle layer of privacy.", image: sheer, alt: "White sheer curtains at a bright window" },
  { slug: "blinds", name: "Window Blinds", description: "Wooden and venetian blinds for precise light control in homes and offices.", image: blinds, alt: "Wooden venetian blinds in a study" },
  { slug: "roller", name: "Roller Blinds", description: "Clean, minimal roller blinds that suit modern living rooms, kitchens and workspaces.", image: roller, alt: "Beige roller blinds on large windows" },
  { slug: "accessories", name: "Curtain Accessories", description: "Rods, tracks, finials, rings and tiebacks to complete every installation.", image: accessories, alt: "Brass curtain rods, rings and tiebacks" },
];

export const gallery = [
  { image: hero, caption: "Linen drapes · Living room" },
  { image: g3, caption: "Layered sheer & blackout · Bedroom" },
  { image: g2, caption: "Roller blinds · Office" },
  { image: g1, caption: "Velvet drapes · Dining room" },
  { image: sheer, caption: "Sheer voile · Sunroom" },
  { image: blinds, caption: "Wooden blinds · Study" },
  { image: roller, caption: "Roller blinds · Lounge" },
  { image: curtains, caption: "Pleated curtains · Bedroom" },
];
