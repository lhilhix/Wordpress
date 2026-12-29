import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CTASection from "../components/CTASection";
import ContactSection, { Footer } from "../components/ContactSection";
import { useLanguage } from "../hooks/useLanguage";
import { BRAND_MEDIA } from "../data/brandMedia";

export default function Home() {
  const { t } = useLanguage();

  const technologies = [
    {
      index: "01",
      title: t("Injeção de Plásticos", "Plastic Injection"),
      subtitle: t(
        "Fabrico de precisão em termoplásticos técnicos e estéticos.",
        "Precision manufacturing in technical and decorative thermoplastics."
      ),
      image: BRAND_MEDIA.injectionFloor,
      href: "/servicos#injection",
    },
    {
      index: "02",
      title: t("Galvanoplastia", "Galvanoplasty"),
      subtitle: t(
        "Cromagem sobre plástico para acabamentos metálicos duradouros.",
        "Plastic chrome plating for durable, high-grade metallic finishes."
      ),
      image: BRAND_MEDIA.chromePlating,
      href: "/servicos#galvanoplasty",
    },
    {
      index: "03",
      title: t("Metalização a Vácuo", "Vacuum Metallization"),
      subtitle: t(
        "Acabamentos refletivos e decorativos de elevado brilho e uniformidade.",
        "Reflective and decorative finishes with crisp optical uniformity."
      ),
      image: BRAND_MEDIA.vacuumMetallization,
      href: "/servicos#metallization",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F3F2EE] dark:bg-[#101A1F] text-[#17252C] dark:text-[#F3F2EE] transition-colors duration-200 selection:bg-[#B88A52] selection:text-white">
      <Navbar />

      <main>
        <Hero />

        {/* 01. Three Technologies. One Manufacturing Partner. */}
        <section className="py-24 px-6 bg-[#F3F2EE] dark:bg-[#101A1F]">
          <div className="max-w-screen-2xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <div className="micro-label text-[#966D3C] dark:text-[#C99B63] mb-3">
                  01 / {t("O Que Fazemos", "What We Do")}
                </div>
                <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE]">
                  {t(
                    "Três tecnologias. Um parceiro industrial.",
                    "Three technologies. One manufacturing partner."
                  )}
                </h2>
              </div>
              <Link
                to="/servicos"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#17252C] dark:text-[#F3F2EE] hover:text-[#B88A52] dark:hover:text-[#B88A52] transition-colors whitespace-nowrap shrink-0"
              >
                {t("Ver todas as soluções", "View all solutions")}
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {technologies.map((tech) => (
                <Link
                  key={tech.index}
                  to={tech.href}
                  className="group bg-white dark:bg-[#17252C] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] bg-[#303E45] overflow-hidden">
                    <img
                      src={tech.image}
                      alt={tech.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <span className="font-mono text-[11px] text-[#B88A52] mb-2">
                      {tech.index}
                    </span>
                    <h3 className="text-xl font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE] mb-2">
                      {tech.title}
                    </h3>
                    <p className="text-sm text-[#303E45]/80 dark:text-[#B9C1C3]/80 leading-relaxed flex-1">
                      {tech.subtitle}
                    </p>
                    <div className="mt-6 pt-4 border-t border-[#17252C]/8 dark:border-[#B9C1C3]/12 flex items-center justify-between text-xs font-semibold text-[#17252C] dark:text-[#F3F2EE] group-hover:text-[#B88A52] transition-colors">
                      <span>{t("Explorar processo", "Explore process")}</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 02. Products: Furniture Components & Sanitary Line */}
        <section className="py-24 px-6 bg-white dark:bg-[#17252C] border-y border-[#17252C]/10 dark:border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto">
            <div className="max-w-2xl mb-14">
              <div className="micro-label text-[#966D3C] dark:text-[#C99B63] mb-3">
                02 / {t("Os Nossos Produtos", "Our Products")}
              </div>
              <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE]">
                {t(
                  "Componentes pensados para valorizar o seu mobiliário e sanitários.",
                  "Components designed to complete your furniture and sanitary lines."
                )}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <Link
                to="/catalogo?categoria=sofa_feet"
                className="lg:col-span-7 group bg-[#F3F2EE] dark:bg-[#101A1F] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] lg:aspect-[16/10] bg-[#EAE8E2] overflow-hidden">
                  <img
                    src={BRAND_MEDIA.furnitureFeet}
                    alt={t("Pés para sofás e componentes de mobiliário", "Sofa feet and furniture components")}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#966D3C] dark:text-[#C99B63] mb-2">
                      {t("Mobiliário", "Furniture")}
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE] mb-2">
                      {t("Componentes de Mobiliário", "Furniture Components")}
                    </h3>
                    <p className="text-sm text-[#303E45]/80 dark:text-[#B9C1C3]/80 max-w-md">
                      {t(
                        "Explore pés de sofá, barras decorativas e acessórios em cromado, dourado, bronze e preto mate.",
                        "Explore sofa feet, decorative bars, and accessories in chrome, gold, bronze, and matte black."
                      )}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#17252C] dark:text-[#F3F2EE] group-hover:text-[#B88A52] transition-colors whitespace-nowrap shrink-0">
                    {t("Ver Catálogo", "Explore Catalogue")}
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>

              <Link
                to="/catalogo?categoria=sanitary"
                className="lg:col-span-5 group bg-[#F3F2EE] dark:bg-[#101A1F] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] lg:flex-1 bg-[#EAE8E2] overflow-hidden">
                  <img
                    src={BRAND_MEDIA.sanitaryChrome}
                    alt={t("Componentes sanitários cromados", "Chrome-plated sanitary components")}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#966D3C] dark:text-[#C99B63] mb-2">
                    {t("Sanitários", "Sanitary")}
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE] mb-2">
                    {t("Produtos Sanitários", "Sanitary Products")}
                  </h3>
                  <p className="text-sm text-[#303E45]/80 dark:text-[#B9C1C3]/80 mb-6">
                    {t(
                      "Acabamentos galvânicos de elevada resistência à corrosão e humidade contínua.",
                      "Electroplated finishes engineered for high corrosion and continuous moisture resistance."
                    )}
                  </p>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#17252C] dark:text-[#F3F2EE] group-hover:text-[#B88A52] transition-colors">
                    {t("Descobrir Linha", "View Line")}
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* 03. Specialist Restoration & Heritage Split */}
        <section className="py-24 px-6 bg-[#17252C] text-[#F3F2EE]">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#B9C1C3]/15 bg-[#303E45]">
                <img
                  src={BRAND_MEDIA.restorationReflector}
                  alt={t("Restauro de refletores de automóveis clássicos", "Classic automotive reflector restoration")}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B88A52] mb-4">
                03 / {t("Restauro Especializado & Experiência", "Specialist Restoration & Heritage")}
              </div>
              <h2 className="display-medium text-[#F3F2EE] mb-6">
                {t(
                  "Mais de seis décadas de evolução industrial em Braga.",
                  "Over six decades of industrial evolution in Braga."
                )}
              </h2>
              <p className="text-base text-[#B9C1C3] leading-relaxed mb-8 max-w-xl">
                {t(
                  "Além da produção em série para a indústria e mobiliário, aplicamos o nosso domínio em deposição metálica no restauro de óticas e refletores de veículos clássicos — devolvendo refletividade e rigor a peças históricas.",
                  "Alongside serial industrial and furniture production, we apply our metallic deposition expertise to restoring classic vehicle optics and reflectors — renewing clarity and heritage precision."
                )}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/restauro"
                  className="inline-flex items-center gap-2 bg-[#B88A52] hover:bg-[#9A7140] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  {t("Conhecer o Serviço de Restauro", "Explore Restoration")}
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 border border-[#B9C1C3]/40 hover:border-[#F3F2EE] text-[#F3F2EE] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  {t("História desde 1964", "Heritage since 1964")}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
