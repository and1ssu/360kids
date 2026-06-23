import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/lib/content";

const rings = [
  "from-sunny-400 to-berry-400",
  "from-brand-400 to-sky-400",
  "from-grape-400 to-berry-400",
];

export default function Testimonials() {
  return (
    <Section id="depoimentos" className="bg-cream">
      <Container>
        <SectionHeading
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          eyebrowClassName="bg-brand-100 text-brand-700"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.items.map((item, index) => (
            <Reveal key={index} delay={index * 90}>
              <figure className="flex h-full flex-col rounded-4xl bg-white p-7 shadow-playful ring-1 ring-ink/5">
                <div className="text-xl leading-none text-sunny-400" aria-hidden="true">
                  ★★★★★
                </div>
                <blockquote className="mt-4 flex-1 font-display text-lg font-semibold leading-snug text-ink">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    className={
                      "inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br text-lg " +
                      rings[index % rings.length]
                    }
                  >
                    {item.avatar}
                  </span>
                  <span>
                    <span className="block font-bold text-ink">{item.author}</span>
                    <span className="block text-sm text-ink/60">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
