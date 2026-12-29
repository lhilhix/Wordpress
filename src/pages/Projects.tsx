import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, X, Info } from "lucide-react";
import Navbar from "../components/Navbar";
import { Footer } from "../components/ContactSection";
import CTASection from "../components/CTASection";
import { BRAND_MEDIA } from "../data/brandMedia";
import { useLanguage } from "../hooks/useLanguage";

type IndustryFilter = "all" | "furniture" | "sanitary" | "industrial" | "automotive";
type ProcessFilter = "all" | "injection" | "galvanoplasty" | "metallization";

interface CaseStudy {
  id: string;
  titlePt: string;
  titleEn: string;
  industry: Exclude<IndustryFilter, "all">;
  industryLabelPt: string;
  industryLabelEn: string;
  process: Exclude<ProcessFilter, "all">;
  processLabelPt: string;
  processLabelEn: string;
  image: string;
  material: string;
  finishPt: string;
  finishEn: string;
  summaryPt: string;
  summaryEn: string;
  challengePt: string;
  challengeEn: string;
  applicationPt: string;
  applicationEn: string;
  enquiryType: "injection" | "galvanoplasty" | "metallization" | "furniture" | "restoration";
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "CS-01",
    titlePt: "Linha de Pés e Barras para Estofos Contemporâneos",
    titleEn: "Contemporary Sofa Feet & Trim Bar Range",
    industry: "furniture",
    industryLabelPt: "Mobiliário",
    industryLabelEn: "Furniture",
    process: "galvanoplasty",
    processLabelPt: "Galvanoplastia",
    processLabelEn: "Galvanoplasty",
    image: BRAND_MEDIA.furnitureFeet,
    material: "ABS Grau Galvânico",
    finishPt: "Cromado, Bronze Escovado e Preto Mate",
    finishEn: "Chrome, Brushed Bronze & Matte Black",
    summaryPt:
      "Produção em série de componentes estruturais e decorativos com estabilidade cromática entre lotes para fabricantes de sofás.",
    summaryEn:
      "Serial manufacturing of structural and decorative components with consistent batch-to-batch metallic tone for sofa makers.",
    challengePt:
      "Garantir aspeto metálico uniforme e resistência mecânica com peso reduzido face a alternativas em metal maciço, cumprindo cadências de entrega semanais.",
    challengeEn:
      "Achieving uniform metallic aesthetics and structural rigidity at a fraction of solid metal weight while meeting recurring weekly dispatch schedules.",
    applicationPt: "Sofás modulares, cadeirões e linhas hoteleiras europeias.",
    applicationEn: "Modular sofas, armchairs, and European hospitality seating.",
    enquiryType: "furniture",
  },
  {
    id: "CS-02",
    titlePt: "Componentes Sanitários de Alta Resistência à Humidade",
    titleEn: "High-Moisture-Resistance Sanitary Hardware",
    industry: "sanitary",
    industryLabelPt: "Sanitários",
    industryLabelEn: "Sanitary",
    process: "galvanoplasty",
    processLabelPt: "Galvanoplastia",
    processLabelEn: "Galvanoplasty",
    image: BRAND_MEDIA.sanitaryChrome,
    material: "ABS / PC-ABS Grau Sanitário",
    finishPt: "Cromado brilhante multicamada",
    finishEn: "Multi-layer bright chrome",
    summaryPt:
      "Revestimento galvânico sobre plástico para botões de descarga, rosetas e componentes de duche em ambientes de condensação contínua.",
    summaryEn:
      "Electroplated finish over engineered plastic for flush actuators, rosettes, and shower components under continuous condensation.",
    challengePt:
      "Assegurar aderência metal-polímero e proteção contra corrosão química provocada por agentes de limpeza de casa de banho.",
    challengeEn:
      "Ensuring reliable metal-to-polymer adhesion and corrosion protection against everyday bathroom cleaning agents.",
    applicationPt: "Autoclismos embutidos, colunas de duche e acessórios de banho.",
    applicationEn: "Concealed cisterns, shower columns, and bathroom fittings.",
    enquiryType: "galvanoplasty",
  },
  {
    id: "CS-03",
    titlePt: "Injeção de Invólucros e Subconjuntos Industriais",
    titleEn: "Technical Enclosures & Industrial Sub-Assemblies",
    industry: "industrial",
    industryLabelPt: "Industrial",
    industryLabelEn: "Industrial",
    process: "injection",
    processLabelPt: "Injeção de Plásticos",
    processLabelEn: "Plastic Injection",
    image: BRAND_MEDIA.injectionFloor,
    material: "PA6-GF / POM / PC-ABS",
    finishPt: "Natural texturado ou acabado técnico",
    finishEn: "Textured natural or technical matte",
    summaryPt:
      "Apoio completo da revisão DFM do modelo 3D à injeção em série com tolerâncias dimensionais controladas.",
    summaryEn:
      "End-to-end support from 3D CAD DFM review to serial molding with controlled dimensional tolerances.",
    challengePt:
      "Controlar empenos em peças técnicas com espessuras variáveis e garantir repetibilidade dimensional em grandes séries.",
    challengeEn:
      "Controlling warpage across variable wall-thickness geometries while sustaining repeatable dimensional tolerances at volume.",
    applicationPt: "Equipamentos elétricos, máquinas industriais e eletrodomésticos.",
    applicationEn: "Electrical assemblies, industrial machinery, and appliances.",
    enquiryType: "injection",
  },
  {
    id: "CS-04",
    titlePt: "Aros e Componentes Decorativos Metalizados a Vácuo",
    titleEn: "Vacuum-Metallized Decorative Bezels & Accents",
    industry: "industrial",
    industryLabelPt: "Industrial",
    industryLabelEn: "Industrial",
    process: "metallization",
    processLabelPt: "Metalização a Vácuo",
    processLabelEn: "Vacuum Metallization",
    image: BRAND_MEDIA.vacuumMetallization,
    material: "PC / ABS / PBT",
    finishPt: "Prata refletiva e dourado técnico (processo validado por projeto)",
    finishEn: "Reflective silver and technical gold (project-validated stack)",
    summaryPt:
      "Deposição metálica em câmara de vácuo para peças estéticas e de iluminação técnica com elevado brilho superficial.",
    summaryEn:
      "Vacuum chamber metallic deposition for aesthetic trims and lighting components requiring crisp optical uniformity.",
    challengePt:
      "Manter limpeza superficial rigorosa antes da metalização para evitar micro-defeitos visíveis sob acabamento espelhado.",
    challengeEn:
      "Maintaining strict surface cleanliness prior to vacuum deposition to prevent visible micro-defects under mirror-bright coats.",
    applicationPt: "Iluminação decorativa, painéis de equipamento e acabamentos premium.",
    applicationEn: "Decorative lighting, equipment fascias, and premium trims.",
    enquiryType: "metallization",
  },
  {
    id: "CS-05",
    titlePt: "Restauro de Refletores Parabólicos de Clássicos",
    titleEn: "Classic Vehicle Parabolic Reflector Restoration",
    industry: "automotive",
    industryLabelPt: "Automóvel",
    industryLabelEn: "Automotive",
    process: "metallization",
    processLabelPt: "Metalização a Vácuo",
    processLabelEn: "Vacuum Metallization",
    image: BRAND_MEDIA.restorationReflector,
    material: "Substratos metálicos e plásticos clássicos",
    finishPt: "Deposição refletiva + selagem protetora",
    finishEn: "Reflective deposition + protective sealing",
    summaryPt:
      "Recuperação minuciosa de óticas antigas com preparação superficial e nova camada metálica de elevada refletividade.",
    summaryEn:
      "Careful refurbishment of vintage headlamp reflectors with surface preparation and fresh high-reflectivity metallic coating.",
    challengePt:
      "Trabalhar sobre peças históricas frágeis e frequentemente oxidadas, preservando a geometria original do feixe luminoso.",
    challengeEn:
      "Handling fragile, aged, and often oxidized heritage parts while preserving original beam geometry.",
    applicationPt: "Automóveis clássicos, motos históricas e projetos de restauro.",
    applicationEn: "Classic cars, vintage motorcycles, and concours restorations.",
    enquiryType: "restoration",
  },
  {
    id: "CS-06",
    titlePt: "Produção Integrada de Injeção + Cromagem",
    titleEn: "Integrated Molding & Chrome Plating Workflow",
    industry: "furniture",
    industryLabelPt: "Mobiliário",
    industryLabelEn: "Furniture",
    process: "injection",
    processLabelPt: "Injeção de Plásticos",
    processLabelEn: "Plastic Injection",
    image: BRAND_MEDIA.chromePlating,
    material: "ABS Grau Galvânico",
    finishPt: "Cromado brilhante de peça única",
    finishEn: "Bright single-flow chrome finish",
    summaryPt:
      "Fluxo verticalizado em Braga reduzindo prazos logísticos e eliminando riscos de danos entre fornecedores separados.",
    summaryEn:
      "Vertical workflow inside our Braga plant reducing lead times and transit damage risks between separate vendors.",
    challengePt:
      "Sincronizar moldagem e banho galvânico de modo a otimizar aderência e minimizar manuseamento intermédio.",
    challengeEn:
      "Synchronizing molding output with plating racks to optimize adhesion and minimize intermediate part handling.",
    applicationPt: "Mobiliário de design, acessórios domésticos e indústria ligeira.",
    applicationEn: "Designer furniture, home accessories, and light industry.",
    enquiryType: "furniture",
  },
];

export default function Projects() {
  const { lang, t } = useLanguage();
  const [industryFilter, setIndustryFilter] = useState<IndustryFilter>("all");
  const [processFilter, setProcessFilter] = useState<ProcessFilter>("all");
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCase(null);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeCase ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeCase]);

  const filteredCases = useMemo(() => {
    return CASE_STUDIES.filter((cs) => {
      const matchInd = industryFilter === "all" || cs.industry === industryFilter;
      const matchProc = processFilter === "all" || cs.process === processFilter;
      return matchInd && matchProc;
    });
  }, [industryFilter, processFilter]);

  const industries: { key: IndustryFilter; labelPt: string; labelEn: string }[] = [
    { key: "all", labelPt: "Todos os setores", labelEn: "All industries" },
    { key: "furniture", labelPt: "Mobiliário", labelEn: "Furniture" },
    { key: "sanitary", labelPt: "Sanitários", labelEn: "Sanitary" },
    { key: "industrial", labelPt: "Industrial", labelEn: "Industrial" },
    { key: "automotive", labelPt: "Automóvel", labelEn: "Automotive" },
  ];

  const processes: { key: ProcessFilter; labelPt: string; labelEn: string }[] = [
    { key: "all", labelPt: "Todos os processos", labelEn: "All processes" },
    { key: "injection", labelPt: "Injeção", labelEn: "Injection" },
    { key: "galvanoplasty", labelPt: "Galvanoplastia", labelEn: "Galvanoplasty" },
    { key: "metallization", labelPt: "Metalização a Vácuo", labelEn: "Vacuum Metallization" },
  ];

  return (
    <div className="min-h-screen bg-[#F3F2EE] dark:bg-[#101A1F] text-[#17252C] dark:text-[#F3F2EE] transition-colors duration-200 selection:bg-[#B88A52] selection:text-white">
      <Navbar />

      <main>
        {/* Header */}
        <section className="bg-[#17252C] text-[#F3F2EE] pt-28 pb-16 px-6 border-b border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B88A52] mb-4">
                {t("Aplicações & Capacidade Produtiva", "Applications & Manufacturing Capability")}
              </div>
              <h1 className="display-large text-[#F3F2EE] mb-5">
                {t("Projetos & Aplicações", "Projects & Applications")}
              </h1>
              <p className="text-base md:text-lg text-[#B9C1C3] leading-relaxed">
                {t(
                  "Exemplos de aplicações industriais onde combinamos injeção de plásticos, galvanoplastia e metalização a vácuo numa única unidade em Braga.",
                  "Representative industrial applications combining plastic injection, galvanoplasty, and vacuum metallization inside one Braga facility."
                )}
              </p>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-[#B9C1C3]/85 max-w-sm border border-[#B9C1C3]/20 p-4 bg-[#101A1F]/40">
              <Info size={16} className="text-[#B88A52] shrink-0 mt-0.5" />
              <span>
                {t(
                  "Os casos abaixo ilustram capacidades técnicas e processos típicos. A especificação exata de cada projeto é validada sob consulta.",
                  "The case studies below illustrate representative manufacturing capabilities. Exact specifications are validated per project enquiry."
                )}
              </span>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="px-6 py-8 bg-white dark:bg-[#17252C] border-b border-[#17252C]/10 dark:border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#303E45]/60 dark:text-[#B9C1C3]/60 mr-2">
                {t("Setor:", "Industry:")}
              </span>
              {industries.map((ind) => (
                <button
                  key={ind.key}
                  type="button"
                  onClick={() => setIndustryFilter(ind.key)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    industryFilter === ind.key
                      ? "bg-[#17252C] text-[#F3F2EE] dark:bg-[#B88A52] dark:text-white"
                      : "text-[#303E45] dark:text-[#B9C1C3] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 hover:border-[#B88A52]"
                  }`}
                >
                  {lang === "en" ? ind.labelEn : ind.labelPt}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#303E45]/60 dark:text-[#B9C1C3]/60 mr-2">
                {t("Processo:", "Process:")}
              </span>
              {processes.map((proc) => (
                <button
                  key={proc.key}
                  type="button"
                  onClick={() => setProcessFilter(proc.key)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    processFilter === proc.key
                      ? "border-b-2 border-[#B88A52] text-[#17252C] dark:text-[#F3F2EE] font-semibold"
                      : "text-[#303E45]/75 dark:text-[#B9C1C3]/75 hover:text-[#17252C] dark:hover:text-[#F3F2EE]"
                  }`}
                >
                  {lang === "en" ? proc.labelEn : proc.labelPt}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Cases Grid */}
        <section className="max-w-screen-2xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredCases.map((cs) => (
                <motion.article
                  key={cs.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setActiveCase(cs)}
                  className="group bg-white dark:bg-[#17252C] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 overflow-hidden flex flex-col cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] bg-[#303E45] overflow-hidden relative">
                    <img
                      src={cs.image}
                      alt={lang === "en" ? cs.titleEn : cs.titlePt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B88A52] mb-2">
                      {lang === "en" ? cs.industryLabelEn : cs.industryLabelPt} ·{" "}
                      {lang === "en" ? cs.processLabelEn : cs.processLabelPt}
                    </div>
                    <h2 className="text-xl font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE] mb-2.5 leading-snug">
                      {lang === "en" ? cs.titleEn : cs.titlePt}
                    </h2>
                    <p className="text-sm text-[#303E45]/80 dark:text-[#B9C1C3]/80 leading-relaxed flex-1 mb-5">
                      {lang === "en" ? cs.summaryEn : cs.summaryPt}
                    </p>
                    <div className="pt-4 border-t border-[#17252C]/8 dark:border-[#B9C1C3]/12 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.1em] text-[#17252C] dark:text-[#F3F2EE] group-hover:text-[#B88A52] transition-colors">
                      <span>{t("Ver detalhe", "View details")}</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* Case Detail Modal */}
        <AnimatePresence>
          {activeCase && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveCase(null)}
                className="absolute inset-0 bg-[#101A1F]/80 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 12 }}
                className="relative bg-white dark:bg-[#17252C] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
                role="dialog"
                aria-modal="true"
              >
                <button
                  type="button"
                  onClick={() => setActiveCase(null)}
                  className="absolute top-4 right-4 z-10 p-2 bg-white/85 dark:bg-[#101A1F]/85 text-[#17252C] dark:text-[#F3F2EE] hover:text-[#B88A52]"
                  aria-label={t("Fechar", "Close")}
                >
                  <X size={20} />
                </button>

                <div className="aspect-[16/8] w-full overflow-hidden bg-[#303E45]">
                  <img
                    src={activeCase.image}
                    alt={lang === "en" ? activeCase.titleEn : activeCase.titlePt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-7 sm:p-10 space-y-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B88A52] mb-2">
                      {activeCase.id} ·{" "}
                      {lang === "en" ? activeCase.industryLabelEn : activeCase.industryLabelPt} ·{" "}
                      {lang === "en" ? activeCase.processLabelEn : activeCase.processLabelPt}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      {lang === "en" ? activeCase.titleEn : activeCase.titlePt}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F3F2EE] dark:bg-[#101A1F] p-5 border border-[#17252C]/10 dark:border-[#B9C1C3]/15 text-sm">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#303E45]/60 dark:text-[#B9C1C3]/60 mb-1">
                        {t("Material", "Material")}
                      </div>
                      <div className="font-semibold">{activeCase.material}</div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#303E45]/60 dark:text-[#B9C1C3]/60 mb-1">
                        {t("Acabamento", "Finish")}
                      </div>
                      <div className="font-semibold">
                        {lang === "en" ? activeCase.finishEn : activeCase.finishPt}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B88A52] mb-2">
                        {t("Desafio Produtivo", "Production Challenge")}
                      </h3>
                      <p className="text-[#303E45]/85 dark:text-[#B9C1C3]/85">
                        {lang === "en" ? activeCase.challengeEn : activeCase.challengePt}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B88A52] mb-2">
                        {t("Aplicação Final", "Final Application")}
                      </h3>
                      <p className="text-[#303E45]/85 dark:text-[#B9C1C3]/85">
                        {lang === "en" ? activeCase.applicationEn : activeCase.applicationPt}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const title =
                          lang === "en" ? activeCase.titleEn : activeCase.titlePt;
                        const enquiryType = activeCase.enquiryType;
                        const sector = activeCase.industryLabelPt;
                        setActiveCase(null);
                        window.dispatchEvent(
                          new CustomEvent("openQuote", {
                            detail: {
                              enquiryType,
                              sector,
                              message:
                                lang === "pt"
                                  ? `Tenho interesse num projeto semelhante a: ${title} (${activeCase.id}).`
                                  : `Interested in a project similar to: ${title} (${activeCase.id}).`,
                            },
                          })
                        );
                      }}
                      className="inline-flex items-center gap-2 bg-[#B88A52] hover:bg-[#9A7140] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                    >
                      {t("Discutir Projeto Semelhante", "Discuss Similar Project")}
                      <ArrowRight size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCase(null)}
                      className="border border-[#17252C]/20 dark:border-[#B9C1C3]/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#B88A52] transition-colors"
                    >
                      {t("Fechar", "Close")}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
