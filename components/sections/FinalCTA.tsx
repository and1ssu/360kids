import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Check from "@/components/ui/Check";
import { finalCta, site } from "@/lib/content";

export default function FinalCTA() {
  return (
    <Section id="comprar" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-grape-50 via-cream to-sunny-50" />
      <Container>
        <Reveal>
          <div className="mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] bg-ink shadow-playful">
            <div className="grid md:grid-cols-5">
              <div className="p-8 sm:p-10 md:col-span-3">
                <h2 className="text-balance font-display text-3xl font-bold text-white sm:text-4xl">
                  {finalCta.title}
                </h2>
                <p className="mt-3 text-white/70">{finalCta.subtitle}</p>
                <ul className="mt-6 space-y-3">
                  {finalCta.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-white/90">
                      <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-500 text-white">
                        <Check className="h-4 w-4" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-center gap-3 bg-gradient-to-br from-sunny-500 to-berry-500 p-8 text-center sm:p-10 md:col-span-2">
                <p className="text-sm font-bold uppercase tracking-wide text-white/80">
                  Acesso completo por
                </p>
                <p className="font-display text-5xl font-bold text-white">
                  {finalCta.price}
                </p>
                <p className="-mt-2 font-semibold text-white/90">
                  {finalCta.installment}
                </p>
                <Button
                  href={site.checkoutUrl}
                  variant="secondary"
                  size="lg"
                  className="mt-2 w-full"
                >
                  {finalCta.cta}
                </Button>
                <p className="text-xs text-white/80">{finalCta.note}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
