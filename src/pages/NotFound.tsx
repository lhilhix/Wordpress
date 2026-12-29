import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import { Footer } from "../components/ContactSection";
import { useLanguage } from "../hooks/useLanguage";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F3F2EE] dark:bg-[#101A1F] text-[#17252C] dark:text-[#F3F2EE] flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-28">
        <div className="max-w-xl text-center">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#966D3C] dark:text-[#C99B63] mb-4 tabular-nums">
            404 · {t("Página não encontrada", "Page not found")}
          </div>
          <h1 className="display-medium text-[#17252C] dark:text-[#F3F2EE] mb-5">
            {t(
              "Esta referência não está disponível.",
              "This page reference could not be found."
            )}
          </h1>
          <p className="text-sm sm:text-base text-[#303E45]/80 dark:text-[#B9C1C3]/80 leading-relaxed mb-9">
            {t(
              "Verifique o endereço ou regresse à página inicial para explorar as nossas soluções industriais e catálogo de componentes.",
              "Check the URL or return to the homepage to explore our industrial capabilities and component catalogue."
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-[#17252C] dark:bg-[#B88A52] text-[#F3F2EE] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#B88A52] dark:hover:bg-[#9A7140] transition-colors"
            >
              <ArrowLeft size={14} />
              {t("Voltar ao Início", "Back to Home")}
            </Link>
            <Link
              to="/catalogo"
              className="inline-flex items-center justify-center gap-2 border border-[#17252C]/25 dark:border-[#B9C1C3]/35 text-[#17252C] dark:text-[#F3F2EE] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#B88A52] hover:text-[#966D3C] dark:hover:text-[#C99B63] transition-colors"
            >
              {t("Ver Catálogo", "Browse Catalogue")}
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
