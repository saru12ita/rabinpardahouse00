import { Ruler, Palette, Scissors, Building2 } from "lucide-react";

export const services = [
  { icon: Ruler, title: "Custom Measurements", text: "We visit your home or office to measure every window precisely for a perfect fit." },
  { icon: Palette, title: "Fabric Selection", text: "Browse a wide range of fabrics, textures and colours with guidance to match your interiors." },
  { icon: Scissors, title: "Stitching & Installation", text: "Curtains tailored to your measurements and installed neatly with the right rods and tracks." },
  { icon: Building2, title: "Home & Office Consultation", text: "Advice on styles, light control and privacy for living rooms, bedrooms and workspaces." },
];

export function ServiceList() {
  return (
    <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => (
        <div key={s.title} className="bg-background p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <s.icon className="h-7 w-7 text-accent" strokeWidth={1.4} />
            <span className="font-serif text-lg text-muted-foreground">0{i + 1}</span>
          </div>
          <h3 className="mt-6 text-2xl text-foreground">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
        </div>
      ))}
    </div>
  );
}
