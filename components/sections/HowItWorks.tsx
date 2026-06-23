import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { howItWorks, site } from "@/lib/content";

const tints = [
  "bg-sky-100 text-sky-700",
  "bg-sunny-100 text-sunny-700",
  "bg-berry-100 text-berry-700",
];

export default function HowItWorks() {
  return (
    <Section id="como-funciona" className="bg-grape-50">
      <Container>
        <SectionHeading
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          eyebrowClassName="bg-sky-100 text-sky-700"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {howItWorks.items.map((step, index) => (
            <Reveal key={step.n} delay={index * 90}>
              <div className="relative h-full rounded-4xl bg-white p-8 shadow-playful ring-1 ring-ink/5">
                <span
                  className={
                    "absolute -top-5 left-8 inline-flex h-12 w-12 items-center justify-center rounded-2xl font-display text-lg font-bold shadow-sm " +
                    tints[index % tints.length]
                  }
                >
                  {step.n}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-ink/70">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href={site.checkoutUrl}>Quero acesso ao método</Button>
        </div>
      </Container>
    </Section>
  );
}
