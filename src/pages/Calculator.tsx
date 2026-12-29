import { motion } from "motion/react";
import Navbar from "../components/Navbar";
import QuoteCalculator from "../components/QuoteCalculator";
import { Footer } from "../components/ContactSection";
import CTASection from "../components/CTASection";
import { useLanguage } from "../hooks/useLanguage";

export default function Calculator() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F3F2EE] dark:bg-[#101A1F] text-[#17252C] dark:text-[#F3F2EE] transition-colors duration-200 selection:bg-[#B88A52] selection:text-white">
      <Navbar />

      <main>
        <section className="bg-[#17252C] text-[#F3F2EE] pt-28 pb-20 px-6 border-b border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B88A52] mb-4">
                {t("Engenharia & Pré-Orçamentação", "Engineering & Pre-Quotation")}
              </div>
              <h1 className="display-large mb-5 text-[#F3F2EE]">
                {t("Calculadora de Orçamento", "Injection Quote Calculator")}
              </h1>
              <p className="text-base md:text-lg text-[#B9C1C3] leading-relaxed max-w-2xl">
                {t(
                  "Estime o investimento indicativo em molde e o custo unitário de produção para moldagem por injeção de plásticos em Braga, Portugal.",
                  "Estimate indicative tooling investment and unit production cost for plastic injection molding in Braga, Portugal."
                )}
              </p>
            </motion.div>
          </div>
        </section>

        <QuoteCalculator />

        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
