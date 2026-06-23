import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Check from "@/components/ui/Check";
import { painSolution } from "@/lib/content";

export default function PainSolution() {
  return (
    <Section id="solucao" className="bg-cream">
      <Container>
        <SectionHeading
          eyebrow={painSolution.eyebrow}
          title={painSolution.title}
          subtitle={painSolution.intro}
          eyebrowClassName="bg-sunny-100 text-sunny-700"
        />

        <ul className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-3">
          {painSolution.items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 90}>
              <div className="h-full rounded-4xl bg-white p-7 shadow-playful ring-1 ring-ink/5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
                  <Check />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-ink/70">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
