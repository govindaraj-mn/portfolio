import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
    <Header />
    <main id="main" tabIndex={-1} className="outline-none">
    <section className="grid min-h-[80vh] place-items-center pt-24">
      <Container className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">404 — Not found</p>
        <h1 className="mt-6 font-display text-6xl text-paper sm:text-7xl">
          This page <em className="text-gold-gradient">doesn&apos;t exist.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-mist">The link may be outdated. Everything worth seeing is a click away.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/work" variant="secondary">View work</ButtonLink>
        </div>
      </Container>
    </section>
    </main>
    <Footer />
    </>
  );
}
