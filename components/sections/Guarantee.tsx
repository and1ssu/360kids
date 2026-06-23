import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { guarantee } from "@/lib/content";

export default function Guarantee() {
  return (
    <Section id="garantia">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-500 to-sky-600 p-8 text-center shadow-playful sm:p-12">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -left-12 bottom-0 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/15 ring-4 ring-white/30 backdrop-blur">
              <span className="font-display text-2xl font-bold text-white">
                {guarantee.badge}
              </span>
            </div>
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
              {guarantee.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
              {guarantee.text}
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
