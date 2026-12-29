import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";

export default function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="py-24 px-6 bg-[#F3F2EE] dark:bg-[#101A1F] border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15 transition-colors duration-200">
      <div className="max-w-4xl mx-auto text-center">
        <div className="micro-label text-[#966D3C] dark:text-[#C99B63] mb-4">
          04 / {t("Trabalhe Connosco", "Let's Work Together")}
        </div>
        <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE] mb-6">
          {t(
            "Tem um componente para fabricar?",
            "Have a component to manufacture?"
          )}
        </h2>
        <p className="text-base md:text-lg text-[#303E45]/80 dark:text-[#B9C1C3]/80 leading-relaxed max-w-2xl mx-auto mb-10">
          {t(
            "Partilhe os requisitos do seu projeto. A nossa equipa técnica avalia aplicação, materiais, acabamentos e viabilidade de produção.",
            "Tell us about your project. Our engineering team evaluates the application, materials, finishes, and manufacturing requirements."
          )}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("openQuote", {
                  detail: { enquiryType: "injection" },
                })
              )
            }
            className="inline-flex items-center justify-center gap-2.5 bg-[#17252C] dark:bg-[#B88A52] text-[#F3F2EE] px-8 py-4 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#B88A52] dark:hover:bg-[#9A7140] transition-colors"
          >
            {t("Pedir Orçamento Industrial", "Request an industrial quotation")}
            <ArrowRight size={15} />
          </button>

          <Link
            to="/calculadora"
            className="inline-flex items-center justify-center gap-2 border border-[#17252C]/25 dark:border-[#B9C1C3]/35 text-[#17252C] dark:text-[#F3F2EE] px-8 py-4 text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#B88A52] hover:text-[#B88A52] transition-colors"
          >
            {t("Simular Custo de Injeção", "Injection Quote Calculator")}
          </Link>
        </div>
      </div>
    </section>
  );
}
