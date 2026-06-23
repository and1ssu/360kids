import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/ui/Reveal";
import { hero, site } from "@/lib/content";

export default function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-cream to-cream" />
      <div className="animate-blob pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-sunny-300/40 blur-3xl" />
      <div
        className="animate-blob pointer-events-none absolute -right-20 top-40 -z-10 h-80 w-80 rounded-full bg-berry-300/40 blur-3xl"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="animate-blob pointer-events-none absolute bottom-0 left-1/3 -z-10 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl"
        style={{ animationDelay: "6s" }}
      />

      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Badge className="ring-brand-200">
              <span className="text-lg">🥦</span> {hero.badge}
            </Badge>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-balance mt-6 font-display text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              Aumente a energia do seu filho em{" "}
              <span className="bg-gradient-to-r from-brand-500 to-sky-500 bg-clip-text text-transparent">
                30%
              </span>{" "}
              e reduza o risco de lesões em{" "}
              <span className="bg-gradient-to-r from-sunny-500 to-berry-500 bg-clip-text text-transparent">
                50%
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-ink/70 sm:text-xl">
              Em apenas <strong className="font-bold text-ink">8 semanas</strong>{" "}
              — sem modificar o paladar da criança ou a rotina da casa.{" "}
              {hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={site.checkoutUrl} size="lg">
                {hero.ctaPrimary}
              </Button>
              <Button href="#como-funciona" variant="secondary" size="lg">
                {hero.ctaSecondary}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <dl className="mx-auto mt-12 grid max-w-xl grid-cols-3 gap-4">
              {hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl bg-white/70 px-3 py-5 shadow-sm ring-1 ring-ink/5 backdrop-blur"
                >
                  <dt className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink/60">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
