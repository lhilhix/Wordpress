import { ArrowRight, Info, CheckCircle2 } from "lucide-react";
import Navbar from "../components/Navbar";
import { Footer } from "../components/ContactSection";
import CTASection from "../components/CTASection";
import { BRAND_MEDIA } from "../data/brandMedia";
import { useLanguage } from "../hooks/useLanguage";

export default function Restoration() {
  const { lang, t } = useLanguage();

  const steps = [
    {
      num: "01",
      titlePt: "Receção & Inspeção Técnica",
      titleEn: "Intake & Technical Inspection",
      descPt:
        "Avaliação do estado do substrato, oxidação, fissuras ou revestimentos antigos através de fotografias ou análise presencial em Braga.",
      descEn:
        "Assessment of substrate condition, oxidation, cracks, or degraded coatings via photo review or in-person inspection in Braga.",
    },
    {
      num: "02",
      titlePt: "Limpeza & Preparação Superficial",
      titleEn: "Cleaning & Surface Preparation",
      descPt:
        "Remoção cuidadosa de resíduos e preparação mecânica/química adaptada a peças antigas frágeis, preservando a geometria original.",
      descEn:
        "Careful removal of residue and mechanical/chemical preparation suited to delicate vintage parts, preserving original geometry.",
    },
    {
      num: "03",
      titlePt: "Aplicação de Camada Base",
      titleEn: "Base Coat Application",
      descPt:
        "Nivelamento superficial com verniz técnico para maximizar aderência e criar uma superfície espelhada antes da câmara de vácuo.",
      descEn:
        "Surface leveling with a technical base coat to maximize adhesion and establish a mirror foundation before vacuum deposition.",
    },
    {
      num: "04",
      titlePt: "Deposição Metálica em Vácuo",
      titleEn: "Vacuum Metallic Deposition",
      descPt:
        "Revestimento metálico refletivo uniforme realizado na nossa linha industrial de metalização a vácuo.",
      descEn:
        "Uniform reflective metallic coating executed inside our industrial vacuum metallization chamber.",
    },
    {
      num: "05",
      titlePt: "Selagem Protetora & Controlo",
      titleEn: "Protective Sealing & QC",
      descPt:
        "Inspeção visual de refletividade e aplicação de proteção adequada para prolongar a durabilidade da ótica restaurada.",
      descEn:
        "Visual reflectivity inspection and appropriate sealing to preserve long-term clarity of the restored optic.",
    },
  ];

  const faqs = [
    {
      qPt: "Que tipos de peças podem ser restauradas?",
      qEn: "What types of parts can be restored?",
      aPt: "Principalmente refletores parabólicos de faróis e óticas de automóveis e motociclos clássicos, bem como alguns componentes decorativos metálicos ou plásticos. Cada peça é validada individualmente antes da aceitação.",
      aEn: "Primarily parabolic headlamp reflectors and optics from classic cars and motorcycles, plus selected decorative metallic or plastic components. Every part is assessed individually before acceptance.",
    },
    {
      qPt: "Preciso enviar fotografias antes de enviar a peça?",
      qEn: "Should I send photos before shipping the part?",
      aPt: "Sim. Envie fotografias nítidas da superfície refletiva, verso e zonas oxidadas, indicando a marca, modelo e ano do veículo. Isto permite uma avaliação preliminar mais rápida e rigorosa.",
      aEn: "Yes. Share clear photos of the reflective face, rear side, and any oxidized areas along with vehicle make, model, and year for an accurate preliminary assessment.",
    },
    {
      qPt: "Quanto tempo demora o processo de restauro?",
      qEn: "How long does restoration take?",
      aPt: "O prazo depende do estado de conservação das peças e da carga das linhas de produção em vácuo. O prazo indicativo é confirmado na proposta técnica após receção e inspeção.",
      aEn: "Lead time depends on part condition and vacuum line scheduling. An indicative turnaround is confirmed in the technical quote upon inspection.",
    },
    {
      qPt: "O acabamento é um revestimento PVD?",
      qEn: "Is this finish a PVD coating?",
      aPt: "O processo industrial utilizado é a deposição metálica por metalização a vácuo. A nomenclatura técnica específica (ex.: evaporação térmica / alumínio / verniz protetor) é confirmada pela nossa equipa consoante o substrato.",
      aEn: "Our industrial process uses metallic deposition via vacuum metallization. Exact technical terminology (e.g., thermal evaporation / aluminum / topcoat) is confirmed by our engineering team depending on the substrate.",
    },
  ];

  const openRestorationQuote = () => {
    window.dispatchEvent(
      new CustomEvent("openQuote", {
        detail: {
          enquiryType: "restoration",
          sector: "Automóvel Clássico",
          message:
            lang === "pt"
              ? "Pedido de avaliação para restauro de refletores/óticas clássicas."
              : "Assessment request for classic vehicle reflector/optic restoration.",
        },
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#F3F2EE] dark:bg-[#101A1F] text-[#17252C] dark:text-[#F3F2EE] transition-colors duration-200 selection:bg-[#B88A52] selection:text-white">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="bg-[#17252C] text-[#F3F2EE] pt-28 pb-20 px-6 border-b border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B88A52] mb-4">
                {t("Serviço Especializado · Clássicos", "Specialist Service · Classics")}
              </div>
              <h1 className="display-large text-[#F3F2EE] mb-6">
                {t(
                  "Restauro de Óticas & Refletores Clássicos",
                  "Classic Vehicle Optic & Reflector Restoration"
                )}
              </h1>
              <p className="text-base md:text-lg text-[#B9C1C3] leading-relaxed mb-8 max-w-xl">
                {t(
                  "Aplicamos a mesma disciplina de deposição metálica em vácuo usada na indústria para devolver nitidez, refletividade e respeito histórico a faróis de veículos clássicos.",
                  "We apply our industrial vacuum metallic deposition expertise to return clarity, reflectivity, and period authenticity to classic vehicle headlamps."
                )}
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={openRestorationQuote}
                  className="inline-flex items-center gap-2 bg-[#B88A52] hover:bg-[#9A7140] text-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  {t("Solicitar Avaliação de Restauro", "Request Restoration Assessment")}
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#B9C1C3]/15 bg-[#303E45]">
                <img
                  src={BRAND_MEDIA.restorationReflector}
                  alt={t(
                    "Refletor clássico restaurado com acabamento espelhado",
                    "Restored classic reflector with mirror finish"
                  )}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Restoration Process Steps */}
        <section className="py-24 px-6 bg-[#F3F2EE] dark:bg-[#101A1F]">
          <div className="max-w-screen-2xl mx-auto">
            <div className="max-w-2xl mb-14">
              <div className="micro-label text-[#B88A52] mb-3">
                {t("Processo em 5 Etapas", "5-Step Workflow")}
              </div>
              <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE]">
                {t(
                  "Como recuperamos a refletividade das suas peças.",
                  "How we restore reflectivity to heritage optics."
                )}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#17252C]/12 dark:border-[#B9C1C3]/15">
              {steps.map((s) => (
                <div
                  key={s.num}
                  className="p-7 bg-white dark:bg-[#17252C] border-r border-b border-[#17252C]/12 dark:border-[#B9C1C3]/15 flex flex-col"
                >
                  <span className="font-mono text-xs text-[#B88A52] mb-4">{s.num}</span>
                  <h3 className="text-lg font-bold tracking-tight mb-3 leading-snug">
                    {lang === "en" ? s.titleEn : s.titlePt}
                  </h3>
                  <p className="text-sm text-[#303E45]/80 dark:text-[#B9C1C3]/80 leading-relaxed">
                    {lang === "en" ? s.descEn : s.descPt}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Suitability & Technical Note */}
        <section className="py-24 px-6 bg-white dark:bg-[#17252C] border-y border-[#17252C]/10 dark:border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden border border-[#17252C]/10 dark:border-[#B9C1C3]/15 bg-[#303E45]">
                <img
                  src={BRAND_MEDIA.vacuumMetallization}
                  alt={t(
                    "Câmara industrial de metalização a vácuo",
                    "Industrial vacuum metallization chamber"
                  )}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="micro-label text-[#B88A52]">
                {t("Preparação & Envio", "Preparation & Intake")}
              </div>
              <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE]">
                {t(
                  "Que informações enviar para avaliação rápida",
                  "What to include for a fast assessment"
                )}
              </h2>

              <ul className="space-y-3 text-sm text-[#303E45]/85 dark:text-[#B9C1C3]/85">
                {[
                  t(
                    "Marca, modelo e ano do veículo clássico.",
                    "Make, model, and year of the classic vehicle."
                  ),
                  t(
                    "Quantidade de refletores ou peças a restaurar.",
                    "Number of reflectors or components to restore."
                  ),
                  t(
                    "Fotografias nítidas do interior refletivo e de zonas com corrosão.",
                    "Clear photos of the reflective surface and any corrosion points."
                  ),
                  t(
                    "Indicação se o vidro/lente já se encontra desmontado.",
                    "Confirmation of whether the glass/lens has already been removed."
                  ),
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={17} className="text-[#B88A52] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-start gap-3 p-4 bg-[#F3F2EE] dark:bg-[#101A1F] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 text-xs text-[#303E45]/80 dark:text-[#B9C1C3]/80">
                <Info size={16} className="text-[#B88A52] shrink-0 mt-0.5" />
                <span>
                  {t(
                    "Nota técnica: Nem todas as peças com corrosão profunda ou substrato degradado são recuperáveis. A viabilidade é sempre confirmada antes de iniciar o serviço.",
                    "Technical note: Not every severely corroded or degraded substrate can be safely restored. Feasibility is always confirmed before work begins."
                  )}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 px-6 bg-[#F3F2EE] dark:bg-[#101A1F]">
          <div className="max-w-screen-2xl mx-auto">
            <div className="micro-label text-[#B88A52] mb-3">FAQ</div>
            <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE] mb-12">
              {t("Perguntas Frequentes sobre Restauro", "Restoration FAQ")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-[#17252C]/12 dark:border-[#B9C1C3]/15 pt-10">
              {faqs.map((f, idx) => (
                <div key={idx}>
                  <h3 className="text-base font-bold text-[#17252C] dark:text-[#F3F2EE] mb-2.5">
                    {lang === "en" ? f.qEn : f.qPt}
                  </h3>
                  <p className="text-sm text-[#303E45]/80 dark:text-[#B9C1C3]/80 leading-relaxed">
                    {lang === "en" ? f.aEn : f.aPt}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
