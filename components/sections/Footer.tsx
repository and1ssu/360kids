import Container from "@/components/ui/Container";
import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream py-12">
      <Container>
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <span className="font-display text-xl font-bold text-ink">
              Performance <span className="text-brand-600">360°</span> Kids
            </span>
            <p className="mt-1 text-sm text-ink/60">{site.tagline}</p>
          </div>
          <p className="text-sm text-ink/50">
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
