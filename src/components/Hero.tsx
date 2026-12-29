import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useSiteSettings } from "../hooks/useSiteSettings";
import { useLanguage } from "../hooks/useLanguage";
import { BRAND_MEDIA } from "../data/brandMedia";

export default function Hero() {
  const { settings } = useSiteSettings();
  const { t } = useLanguage();

  const getHeroImageSrc = (imgUrl?: string) => {
    if (
      !imgUrl ||
      imgUrl === "/fabricabueso.png" ||
      imgUrl === "fabricabueso.png" ||
      imgUrl === "public/fabricabueso.png" ||
      imgUrl.includes("unsplash.com") ||
      imgUrl.includes("picsum.photos")
    ) {
      return BRAND_MEDIA.heroFactory;
    }
    if (imgUrl.startsWith("http://") || imgUrl.startsWith("https://") || imgUrl.startsWith("data:")) {
      return imgUrl;
    }
    return BRAND_MEDIA.heroFactory;
  };

  return (
    <section className="relative bg-[#17252C] text-[#F3F2EE] overflow-hidden">
      {/* Main Hero Split */}
      <div className="max-w-screen-2xl mx-auto px-6 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B88A52] mb-6">
            {t(
              "Engenharia · Fabrico · Acabamento",
              "Engineering · Manufacturing · Finishing"
            )}
          </div>

          <h1 className="display-large text-[#F3F2EE] mb-6">
            {t(
              "Precisão em cada componente. Excelência em cada acabamento.",
              "Precision in every component. Excellence in every finish."
            )}
          </h1>

          <p className="text-lg text-[#B9C1C3] leading-relaxed max-w-xl mb-10 font-light">
            {t(
              "Da conceção ao componente. Do componente à perfeição. Fabricação industrial integrada em Braga, Portugal, desde 1964.",
              "From concept to component. From component to perfection. Integrated industrial manufacturing in Braga, Portugal, since 1964."
            )}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/servicos"
              className="inline-flex items-center justify-center gap-2.5 bg-[#B88A52] hover:bg-[#9A7140] text-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
            >
              {t("Descobrir Capacidades", "Discover our capabilities")}
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/catalogo"
              className="inline-flex items-center justify-center gap-2 border border-[#B9C1C3]/40 hover:border-[#F3F2EE] text-[#F3F2EE] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
            >
              {t("Explorar Produtos", "Explore products")}
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative min-h-[300px] lg:min-h-[440px] bg-[#303E45] overflow-hidden border border-[#B9C1C3]/15"
        >
          <img
            src={getHeroImageSrc(settings?.heroImage)}
            alt={t("Instalações industriais da Plásticos Bueso em Braga", "Plásticos Bueso manufacturing facility in Braga")}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src !== BRAND_MEDIA.heroFactory) {
                target.src = BRAND_MEDIA.heroFactory;
              }
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17252C]/65 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[11px] font-mono text-[#F3F2EE]/90">
            <span>{t("Braga, Portugal", "Braga, Portugal")}</span>
            <span className="tabular-nums">EST. 1964</span>
          </div>
        </motion.div>
      </div>

      {/* Heritage Metrics Strip */}
      <div className="border-t border-[#B9C1C3]/15">
        <div className="max-w-screen-2xl mx-auto px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#F3F2EE] tabular-nums">
              1964
            </div>
            <div className="text-xs text-[#B9C1C3] mt-1">
              {t("Herança Industrial", "Industrial Heritage")}
            </div>
          </div>
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#F3F2EE] tabular-nums">
              3
            </div>
            <div className="text-xs text-[#B9C1C3] mt-1">
              {t("Tecnologias Nucleares", "Core Technologies")}
            </div>
          </div>
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#F3F2EE] tabular-nums">
              3
            </div>
            <div className="text-xs text-[#B9C1C3] mt-1">
              {t("Gerações de Saber-Fazer", "Generations of Craft")}
            </div>
          </div>
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#B88A52] tabular-nums">
              PT
            </div>
            <div className="text-xs text-[#B9C1C3] mt-1">
              {t("Produzido em Portugal", "Made in Portugal")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
