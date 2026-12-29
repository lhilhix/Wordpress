import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import { Footer } from "../components/ContactSection";
import CTASection from "../components/CTASection";
import QuoteCalculator from "../components/QuoteCalculator";
import { useLanguage } from "../hooks/useLanguage";
import { BRAND_MEDIA } from "../data/brandMedia";

export default function Services() {
  const { t } = useLanguage();

  const solutions = [
    {
      id: "injection",
      index: "01",
      title: t("Injeção de Plásticos", "Plastic Injection"),
      tagline: t("Fabrico de precisão em série", "Serial precision manufacturing"),
      description: t(
        "Produção de componentes técnicos e estéticos numa ampla gama de termoplásticos, desde peças funcionais de engenharia até acabamentos de mobiliário e sanitários.",
        "Production of technical and aesthetic components across engineering and decorative thermoplastics, from functional assemblies to furniture and sanitary trims."
      ),
      capabilities: [
        t("Polímeros técnicos: ABS, PC, PC/ABS, PA66, POM, PBT e PP", "Engineering polymers: ABS, PC, PC/ABS, PA66, POM, PBT & PP"),
        t("Apoio em engenharia DFM e acompanhamento de moldes", "DFM engineering evaluation and tooling follow-up"),
        t("Controlo dimensional e rastreabilidade por lote", "Dimensional inspection and batch traceability"),
        t("Integração direta com linhas de cromagem e metalização", "Direct integration with chrome plating and metallization lines"),
      ],
      image: BRAND_MEDIA.injectionFloor,
      enquiryType: "injection" as const,
    },
    {
      id: "galvanoplasty",
      index: "02",
      title: t("Galvanoplastia (Cromagem)", "Galvanoplasty (Chrome Plating)"),
      tagline: t("Acabamento metálico eletrolítico", "Electroplated metallic finish"),
      description: t(
        "Deposição multicamada sobre substratos plásticos (principalmente ABS e PC/ABS) conferindo brilho espelhado, toque metálico e elevada resistência à corrosão e desgaste.",
        "Multi-layer electrolytic deposition over plastic substrates (primarily ABS and PC/ABS), delivering mirror gloss, metallic feel, and strong wear and corrosion resistance."
      ),
      capabilities: [
        t("Acabamentos cromado brilho, cetinado e variantes metálicas", "Mirror chrome, satin, and decorative metallic finishes"),
        t("Ideal para sanitários, mobiliário e componentes automóveis", "Ideal for sanitary hardware, furniture, and automotive trims"),
        t("Elevada durabilidade mecânica e estabilidade em ambientes húmidos", "High mechanical durability in humid service environments"),
        t("Controlo rigoroso de aderência e espessura de camada", "Strict adhesion and coating-thickness verification"),
      ],
      image: BRAND_MEDIA.chromePlating,
      enquiryType: "galvanoplasty" as const,
    },
    {
      id: "metallization",
      index: "03",
      title: t("Metalização a Vácuo", "Vacuum Metallization"),
      tagline: t("Deposição metálica refletiva e decorativa", "Reflective and decorative deposition"),
      description: t(
        "Aplicação de camadas metálicas finas em câmara de vácuo para efeitos espelhados, óticos ou decorativos em geometrias complexas e múltiplos substratos plásticos.",
        "Application of thin metallic layers inside a vacuum chamber for optical, mirror-like, or decorative finishes across complex geometries and polymer substrates."
      ),
      capabilities: [
        t("Elevada refletividade para óticas, refletores e iluminação", "High reflectivity for optics, reflectors, and lighting"),
        t("Versatilidade de tonalidades (prata, dourado, bronze, fumo)", "Versatile tonal range (silver, gold, bronze, smoked)"),
        t("Processo seco compatível com peças leves e geometrias finas", "Dry process suitable for lightweight and intricate parts"),
        t("Aplicável tanto em séries industriais como em restauro clássico", "Available for both industrial runs and classic restoration"),
      ],
      image: BRAND_MEDIA.vacuumMetallization,
      enquiryType: "metallization" as const,
      note: t(
        "Nota técnica: a tecnologia exata de deposição (evaporação térmica ou variante aplicável) é confirmada pela equipa de produção conforme os requisitos de cada projeto.",
        "Technical note: the exact deposition process specification is confirmed by our production team based on each application's requirements."
      ),
    },
  ];

  const comparisonRows = [
    {
      feature: t("Tipo de processo", "Process type"),
      galv: t("Deposição química / eletrolítica em banho", "Chemical / electrolytic bath deposition"),
      vac: t("Deposição metálica em câmara de vácuo", "Thin-film deposition in vacuum chamber"),
    },
    {
      feature: t("Substratos típicos", "Typical substrates"),
      galv: "ABS / PC-ABS",
      vac: t("ABS, PC, PBT, PS, acrílicos e metais", "ABS, PC, PBT, PS, acrylics & metals"),
    },
    {
      feature: t("Resistência à abrasão e humidade", "Abrasion & moisture resistance"),
      galv: t("Muito elevada (uso sanitário e exterior)", "Very high (sanitary & exterior use)"),
      vac: t("Boa com verniz de proteção (interior / ótica)", "Good with protective topcoat (interior / optics)"),
    },
    {
      feature: t("Aplicações ideais", "Best applications"),
      galv: t("Pés de sofá, torneiras, chuveiros, trims", "Sofa feet, taps, showerheads, trims"),
      vac: t("Refletores, faróis clássicos, frascos, decoração", "Reflectors, classic lamps, packaging, decor"),
    },
    {
      feature: t("Flexibilidade de tonalidade", "Color flexibility"),
      galv: t("Cromado, níquel, dourado, bronze, preto", "Chrome, nickel, gold, bronze, black"),
      vac: t("Ampla gama refletiva e translúcida", "Wide reflective and tinted spectrum"),
    },
  ];

  const workflow = [
    { step: "01", title: t("Análise Técnica", "Technical Review"), desc: t("Avaliação de desenhos 2D/3D, aplicação e requisitos de acabamento.", "Review of 2D/3D files, application and finish requirements.") },
    { step: "02", title: t("Seleção de Material", "Material Selection"), desc: t("Definição do polímero e processo superficial mais adequados.", "Defining optimal polymer and surface process.") },
    { step: "03", title: t("Orçamentação", "Quotation"), desc: t("Proposta formal com investimento em molde, preço unitário e prazo.", "Formal proposal with tooling, unit pricing and lead time.") },
    { step: "04", title: t("Amostragem", "Sampling"), desc: t("Injeção e acabamento de amostras para validação estética e dimensional.", "Molded and finished samples for aesthetic and dimensional approval.") },
    { step: "05", title: t("Produção em Série", "Serial Production"), desc: t("Fabrico controlado com acompanhamento de qualidade em linha.", "Controlled manufacturing with in-line quality checks.") },
    { step: "06", title: t("Expedição", "Inspection & Dispatch"), desc: t("Inspeção final, embalagem técnica e expedição para Portugal e Europa.", "Final inspection, protective packaging and European dispatch.") },
  ];

  return (
    <div className="min-h-screen bg-[#F3F2EE] dark:bg-[#101A1F] text-[#17252C] dark:text-[#F3F2EE] transition-colors duration-200 selection:bg-[#B88A52] selection:text-white">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="bg-[#17252C] text-[#F3F2EE] pt-24 pb-20 px-6 border-b border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="max-w-3xl"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B88A52] mb-4">
                {t("Soluções Industriais", "Industrial Solutions")}
              </div>
              <h1 className="display-large mb-6">
                {t(
                  "Engenharia, injeção e acabamento metálico sob um só teto.",
                  "Engineering, injection, and metallic finishing under one roof."
                )}
              </h1>
              <p className="text-lg text-[#B9C1C3] leading-relaxed max-w-2xl mb-10">
                {t(
                  "Três processos complementares que permitem reduzir cadeias logísticas, assegurar consistência de cor e controlar cada detalhe desde o polímero até à peça final.",
                  "Three complementary technologies that simplify your supply chain, ensure finish consistency, and control every detail from polymer to final component."
                )}
              </p>

              <nav
                aria-label={t("Atalhos de soluções", "Solutions jump links")}
                className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-6 border-t border-[#B9C1C3]/15 text-xs font-mono uppercase tracking-[0.12em]"
              >
                <a href="#injection" className="text-[#F3F2EE]/85 hover:text-[#B88A52] transition-colors whitespace-nowrap">
                  01 · {t("Injeção", "Injection")}
                </a>
                <a href="#galvanoplasty" className="text-[#F3F2EE]/85 hover:text-[#B88A52] transition-colors whitespace-nowrap">
                  02 · {t("Galvanoplastia", "Galvanoplasty")}
                </a>
                <a href="#metallization" className="text-[#F3F2EE]/85 hover:text-[#B88A52] transition-colors whitespace-nowrap">
                  03 · {t("Metalização", "Metallization")}
                </a>
                <a href="#comparison" className="text-[#F3F2EE]/85 hover:text-[#B88A52] transition-colors whitespace-nowrap">
                  {t("Comparação", "Comparison")}
                </a>
                <a href="#quote-calculator" className="text-[#B88A52] hover:text-[#F3F2EE] transition-colors whitespace-nowrap">
                  {t("Calculadora", "Calculator")} ↓
                </a>
              </nav>
            </motion.div>
          </div>
        </section>

        {/* Core Technologies */}
        <section className="py-20 px-6">
          <div className="max-w-screen-2xl mx-auto space-y-24">
            {solutions.map((item, idx) => (
              <div
                key={item.id}
                id={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch"
              >
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="h-full min-h-[300px] aspect-[4/3] bg-[#303E45] overflow-hidden border border-[#17252C]/10 dark:border-[#B9C1C3]/15">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 flex flex-col justify-center ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B88A52] mb-2">
                    {item.index} · {item.tagline}
                  </div>
                  <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE] mb-5">
                    {item.title}
                  </h2>
                  <p className="text-base text-[#303E45]/85 dark:text-[#B9C1C3]/85 leading-relaxed mb-7">
                    {item.description}
                  </p>
                  <ul className="space-y-3 mb-8 border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15 pt-6">
                    {item.capabilities.map((cap) => (
                      <li key={cap} className="text-sm text-[#17252C] dark:text-[#F3F2EE] flex items-start gap-3">
                        <span className="w-1.5 h-1.5 bg-[#B88A52] mt-2 shrink-0" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                  {item.note && (
                    <p className="text-xs italic text-[#303E45]/70 dark:text-[#B9C1C3]/70 mb-7">
                      {item.note}
                    </p>
                  )}
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("openQuote", {
                            detail: { enquiryType: item.enquiryType },
                          })
                        )
                      }
                      className="inline-flex items-center gap-2 bg-[#17252C] dark:bg-[#B88A52] text-[#F3F2EE] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#B88A52] dark:hover:bg-[#9A7140] transition-colors"
                    >
                      {t("Pedir Avaliação Técnica", "Request Technical Quote")}
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Comparison Table: Galvanoplasty vs Vacuum Metallization */}
        <section id="comparison" className="py-20 px-6 bg-white dark:bg-[#17252C] border-y border-[#17252C]/10 dark:border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto">
            <div className="max-w-2xl mb-12">
              <div className="micro-label text-[#B88A52] mb-3">
                {t("Guia Técnico", "Technical Comparison")}
              </div>
              <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE]">
                {t(
                  "Galvanoplastia vs. Metalização a Vácuo",
                  "Galvanoplasty vs. Vacuum Metallization"
                )}
              </h2>
            </div>

            <div className="overflow-x-auto border border-[#17252C]/12 dark:border-[#B9C1C3]/15">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-[#17252C] text-[#F3F2EE] text-xs font-mono uppercase tracking-wider">
                    <th className="p-4 sm:p-5 w-1/3">{t("Critério", "Criterion")}</th>
                    <th className="p-4 sm:p-5 w-1/3">{t("Galvanoplastia (Cromagem)", "Galvanoplasty (Chrome Plating)")}</th>
                    <th className="p-4 sm:p-5 w-1/3">{t("Metalização a Vácuo", "Vacuum Metallization")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#17252C]/10 dark:divide-[#B9C1C3]/15 text-sm">
                  {comparisonRows.map((row) => (
                    <tr key={row.feature} className="bg-[#F3F2EE]/50 dark:bg-[#101A1F]/40">
                      <td className="p-4 sm:p-5 font-semibold text-[#17252C] dark:text-[#F3F2EE]">
                        {row.feature}
                      </td>
                      <td className="p-4 sm:p-5 text-[#303E45] dark:text-[#B9C1C3]">{row.galv}</td>
                      <td className="p-4 sm:p-5 text-[#303E45] dark:text-[#B9C1C3]">{row.vac}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Step-by-Step Manufacturing Workflow */}
        <section className="py-20 px-6 bg-[#F3F2EE] dark:bg-[#101A1F]">
          <div className="max-w-screen-2xl mx-auto">
            <div className="max-w-2xl mb-12">
              <div className="micro-label text-[#B88A52] mb-3">
                {t("Processo", "Workflow")}
              </div>
              <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE]">
                {t("Do desenho à expedição em seis etapas.", "From drawing to dispatch in six steps.")}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bfi-grid">
              {workflow.map((w) => (
                <div key={w.step} className="bfi-grid-item bg-white dark:bg-[#17252C]">
                  <div className="font-mono text-xs text-[#B88A52] mb-3">{w.step}</div>
                  <h3 className="text-lg font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE] mb-2">
                    {w.title}
                  </h3>
                  <p className="text-sm text-[#303E45]/80 dark:text-[#B9C1C3]/80 leading-relaxed">
                    {w.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Embedded Interactive Injection Molding Quote Calculator */}
        <QuoteCalculator compactHeader />

        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
