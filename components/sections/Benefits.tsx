import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { benefits } from "@/lib/content";
import { accents, type Accent } from "@/lib/colors";

export default function Benefits() {
  return (
    <Section id="beneficios" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cream to-grape-50" />
      <Container>
        <SectionHeading
          eyebrow={benefits.eyebrow}
          title={benefits.title}
          eyebrowClassName="bg-berry-100 text-berry-700"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.items.map((benefit, index) => {
            const accent = accents[benefit.color as Accent];
            return (
              <Reveal key={benefit.title} delay={index * 90}>
                <div className="group h-full rounded-4xl bg-white p-7 shadow-playful ring-1 ring-ink/5 transition-transform duration-300 hover:-translate-y-1.5">
                  <span
                    className={
                      "inline-flex h-14 w-14 items-center justify-center rounded-2xl text-3xl " +
                      accent.soft
                    }
                  >
                    {benefit.icon}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-ink/70">{benefit.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
