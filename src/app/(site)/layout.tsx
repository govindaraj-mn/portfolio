import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AskWidget } from "@/components/ask/AskWidget";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <AskWidget />
    </>
  );
}
