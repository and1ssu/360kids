export type Accent = "brand" | "sunny" | "berry" | "sky" | "grape";

type AccentStyles = {
  soft: string;
  text: string;
  solid: string;
  gradient: string;
};

// Class strings are written out in full so Tailwind's JIT can detect them.
export const accents: Record<Accent, AccentStyles> = {
  brand: { soft: "bg-brand-100", text: "text-brand-700", solid: "bg-brand-500", gradient: "from-brand-400 to-brand-600" },
  sunny: { soft: "bg-sunny-100", text: "text-sunny-700", solid: "bg-sunny-500", gradient: "from-sunny-400 to-sunny-600" },
  berry: { soft: "bg-berry-100", text: "text-berry-700", solid: "bg-berry-500", gradient: "from-berry-400 to-berry-600" },
  sky: { soft: "bg-sky-100", text: "text-sky-700", solid: "bg-sky-500", gradient: "from-sky-400 to-sky-600" },
  grape: { soft: "bg-grape-100", text: "text-grape-700", solid: "bg-grape-500", gradient: "from-grape-400 to-grape-600" },
};
