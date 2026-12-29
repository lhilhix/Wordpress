import { motion } from "motion/react";
import { Award, Users, History, Globe, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Footer } from "../components/ContactSection";
import CTASection from "../components/CTASection";
import HistorySection from "../components/HistorySection";
import { useSiteSettings } from "../hooks/useSiteSettings";
import { useLanguage } from "../hooks/useLanguage";
import { BRAND_MEDIA } from "../data/brandMedia";

export default function About() {
  const { settings } = useSiteSettings();
  const { lang, t } = useLanguage();

  const milestones = [
    {
      year: "1964",
      eventPt: "Fundação da Plásticos Bueso em Braga, Portugal, marcando o início da primeira geração industrial.",
      eventEn: "Founding of Plásticos Bueso in Braga, Portugal, starting the first industrial generation.",
    },
    {
      year: "1980s",
      eventPt: "Consolidação produtiva e introdução de processos dedicados de acabamento de superfícies metálicas sobre plástico.",
      eventEn: "Production consolidation and introduction of dedicated metallic surface finishing over plastics.",
    },
    {
      year: "2000s",
      eventPt: "Modernização do parque de injeção, linhas de galvanoplastia e expansão para o setor do mobiliário e sanitários.",
      eventEn: "Modernization of molding capacity, electroplating lines, and expansion into furniture and sanitary sectors.",
    },
    {
      year: "Hoje",
      yearEn: "Today",
      eventPt: "Três gerações depois, integramos injeção, galvanoplastia e metalização a vácuo com foco em clientes industriais europeus e restauro especializado.",
      eventEn: "Three generations later, we integrate injection, galvanoplasty, and vacuum metallization for European industrial clients and specialist restoration.",
    },
  ];

  const faqs = [
    {
      qPt: "Quais são as principais tecnologias internas?",
      qEn: "What are your core in-house technologies?",
      aPt: "Trabalhamos em três frentes complementares: injeção de plásticos técnicos e estéticos, galvanoplastia (cromagem sobre plástico) e metalização a vácuo.",
      aEn: "We operate three complementary processes: precision plastic injection, galvanoplasty (chrome plating on plastic), and vacuum metallization.",
    },
    {
      qPt: "Que materiais plásticos são processados?",
      qEn: "Which polymer materials do you process?",
      aPt: "Processamos termoplásticos de engenharia e grau estético, incluindo ABS, ABS grau galvânico, PC, PC-ABS, PA6, POM, PBT e polipropileno.",
      aEn: "We process engineering and aesthetic thermoplastics including ABS, plating-grade ABS, PC, PC-ABS, PA6, POM, PBT, and polypropylene.",
    },
    {
      qPt: "A metalização a vácuo é sempre designada como PVD?",
      qEn: "Is vacuum metallization always labeled as PVD?",
      aPt: "Não generalizamos a designação PVD sem validação técnica do projeto. O nosso processo industrial base é a deposição metálica em câmara de vácuo, cuja especificação exata é confirmada com a equipa de engenharia.",
      aEn: "We do not generalize PVD terminology without project-level technical confirmation. Our baseline process is vacuum chamber metallic deposition, with exact specifications confirmed by engineering.",
    },
    {
      qPt: "Trabalham tanto para séries industriais como para projetos à medida?",
      qEn: "Do you handle both serial production and bespoke projects?",
      aPt: "Sim. Fornecemos componentes em série para mobiliário, sanitários e indústria, além de acompanhar desenvolvimento à medida e restauro especializado de óticas clássicas.",
      aEn: "Yes. We supply serial production for furniture, sanitary, and industrial OEMs alongside bespoke development and specialist classic optic restoration.",
    },
  ];

  const teamImage =
    settings?.aboutImage && !settings.aboutImage.includes("picsum.photos")
      ? settings.aboutImage
      : BRAND_MEDIA.heroFactory;

  return (
    <div className="min-h-screen bg-[#F3F2EE] dark:bg-[#101A1F] text-[#17252C] dark:text-[#F3F2EE] transition-colors duration-200 selection:bg-[#B88A52] selection:text-white">
      <Navbar />

      <main>
        {/* Header */}
        <section className="bg-[#17252C] text-[#F3F2EE] pt-28 pb-20 px-6 border-b border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B88A52] mb-4">
              {t("Empresa · Braga, Portugal · Desde 1964", "Company · Braga, Portugal · Since 1964")}
            </div>
            <h1 className="display-large text-[#F3F2EE] mb-8 max-w-4xl">
              {t(
                "Da conceção ao componente. Do componente à perfeição.",
                "From concept to component. From component to perfection."
              )}
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl text-base md:text-lg text-[#B9C1C3] leading-relaxed">
              <p>
                {lang === "pt" && settings?.aboutText
                  ? settings.aboutText
                  : t(
                      "Desde 1964 que a Plásticos Bueso une rigor industrial europeu e continuidade familiar em Braga. Transformamos polímeros técnicos e acabamentos metálicos em componentes fiáveis para múltiplos setores.",
                      "Since 1964, Plásticos Bueso has combined European industrial rigor with family continuity in Braga. We transform engineered polymers and metallic finishes into dependable components across diverse industries."
                    )}
              </p>
              <p>
                {t(
                  "A nossa força reside na integração vertical: injeção de plásticos, galvanoplastia e metalização a vácuo sob o mesmo teto — garantindo consistência, rastreabilidade e resposta ágil.",
                  "Our strength lies in vertical integration: plastic injection, galvanoplasty, and vacuum metallization under one roof — delivering consistency, traceability, and responsive lead times."
                )}
              </p>
            </div>
          </div>
        </section>

        <HistorySection />

        {/* Values Grid */}
        <section className="max-w-screen-2xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#17252C]/12 dark:border-[#B9C1C3]/15">
            {[
              {
                icon: History,
                title: t("Herança", "Heritage"),
                desc: t(
                  "Mais de 60 anos de experiência prática construída ao longo de três gerações.",
                  "Over 60 years of hands-on experience built across three generations."
                ),
                bg: "bg-white dark:bg-[#17252C]",
              },
              {
                icon: Award,
                title: t("Rigor", "Rigor"),
                desc: t(
                  "Processos orientados para consistência dimensional e qualidade de acabamento.",
                  "Processes oriented toward dimensional consistency and surface finish quality."
                ),
                bg: "bg-[#F3F2EE] dark:bg-[#101A1F]",
              },
              {
                icon: Users,
                title: t("Equipa", "People"),
                desc: t(
                  "Conhecimento acumulado em moldagem, banhos galvânicos e deposição em vácuo.",
                  "Deep shop-floor expertise in molding, plating baths, and vacuum deposition."
                ),
                bg: "bg-[#17252C] dark:bg-[#0D161A] text-[#F3F2EE]",
                dark: true,
              },
              {
                icon: Globe,
                title: t("Europa", "Europe"),
                desc: t(
                  "Produção portuguesa preparada para responder a clientes nacionais e internacionais.",
                  "Portuguese manufacturing ready to support domestic and European OEM partners."
                ),
                bg: "bg-white dark:bg-[#17252C]",
              },
            ].map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={i}
                  className={`p-8 border-r border-b border-[#17252C]/12 dark:border-[#B9C1C3]/15 ${v.bg}`}
                >
                  <Icon className="text-[#B88A52] mb-5" size={28} />
                  <h3
                    className={`text-xl font-bold tracking-tight mb-3 ${
                      v.dark ? "text-[#F3F2EE]" : "text-[#17252C] dark:text-[#F3F2EE]"
                    }`}
                  >
                    {v.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      v.dark ? "text-[#B9C1C3]" : "text-[#303E45]/80 dark:text-[#B9C1C3]/80"
                    }`}
                  >
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 px-6 bg-white dark:bg-[#17252C] border-y border-[#17252C]/10 dark:border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto">
            <div className="micro-label text-[#B88A52] mb-10">
              {t("Percurso Industrial", "Industrial Timeline")}
            </div>
            <div className="divide-y divide-[#17252C]/10 dark:divide-[#B9C1C3]/15">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="py-8 flex flex-col md:flex-row gap-6 md:items-center"
                >
                  <div className="font-mono text-3xl sm:text-4xl font-semibold text-[#B88A52] md:w-48 shrink-0 tabular-nums">
                    {lang === "en" && m.yearEn ? m.yearEn : m.year}
                  </div>
                  <div className="text-lg sm:text-xl font-medium text-[#17252C] dark:text-[#F3F2EE] leading-snug max-w-3xl">
                    {lang === "en" ? m.eventEn : m.eventPt}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Facility Split */}
        <section className="max-w-screen-2xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden border border-[#17252C]/10 dark:border-[#B9C1C3]/15 bg-[#303E45]">
              <img
                src={teamImage}
                alt={t("Instalações da Plásticos Bueso em Braga", "Plásticos Bueso facility in Braga")}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:col-span-6 grid grid-rows-2 gap-6">
              <div className="overflow-hidden border border-[#17252C]/10 dark:border-[#B9C1C3]/15 bg-[#303E45] min-h-[220px]">
                <img
                  src={BRAND_MEDIA.injectionFloor}
                  alt={t("Linha de injeção de plásticos", "Plastic injection floor")}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="bg-[#17252C] text-[#F3F2EE] p-8 sm:p-10 flex flex-col justify-center border border-[#17252C] dark:border-[#B9C1C3]/15">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B88A52] mb-2">
                  {t("Visita & Contacto Técnico", "Visit & Technical Contact")}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
                  {t(
                    "Parceria próxima da conceção à entrega.",
                    "Hands-on partnership from concept to delivery."
                  )}
                </h2>
                <p className="text-sm text-[#B9C1C3] mb-6 max-w-md leading-relaxed">
                  {t(
                    "Fale diretamente com a nossa equipa em Braga para validar projetos, acabamentos ou visitar a unidade industrial.",
                    "Speak directly with our Braga team to validate projects, finishes, or arrange a facility visit."
                  )}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("openQuote", {
                          detail: { enquiryType: "injection" },
                        })
                      )
                    }
                    className="inline-flex items-center gap-2 bg-[#B88A52] hover:bg-[#9A7140] text-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                  >
                    {t("Pedir Orçamento", "Request Quote")}
                    <ArrowRight size={14} />
                  </button>
                  <Link
                    to="/servicos"
                    className="inline-flex items-center gap-2 border border-[#B9C1C3]/35 hover:border-[#F3F2EE] text-[#F3F2EE] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                  >
                    {t("Ver Soluções", "View Solutions")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-6 bg-white dark:bg-[#17252C] border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto">
            <div className="micro-label text-[#B88A52] mb-3">FAQ</div>
            <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE] mb-12">
              {t("Perguntas Frequentes", "Frequently Asked Questions")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-8 border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15">
              {faqs.map((item, idx) => (
                <div key={idx}>
                  <h3 className="text-base font-bold text-[#17252C] dark:text-[#F3F2EE] mb-2.5">
                    {lang === "en" ? item.qEn : item.qPt}
                  </h3>
                  <p className="text-sm text-[#303E45]/80 dark:text-[#B9C1C3]/80 leading-relaxed">
                    {lang === "en" ? item.aEn : item.aPt}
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
