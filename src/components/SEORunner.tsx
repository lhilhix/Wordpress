import { useEffect } from "react";
import { subscribeToSiteSettings } from "../services/productService";
import { useLanguage } from "../hooks/useLanguage";

export default function SEORunner() {
  const { lang } = useLanguage();

  useEffect(() => {
    const defaultTitle =
      lang === "en"
        ? "Plásticos Bueso | Injection Molding, Galvanoplasty & Metallization since 1964"
        : "Plásticos Bueso | Moldagem por Injeção, Galvanoplastia e Metalização desde 1964";
    const defaultDesc =
      lang === "en"
        ? "Integrated industrial manufacturing in Braga, Portugal, since 1964. Plastic injection, chrome plating, vacuum metallization, furniture components, sanitary hardware, and classic optic restoration."
        : "Fabricação industrial integrada em Braga, Portugal, desde 1964. Injeção de plásticos, cromagem, metalização a vácuo, componentes para mobiliário, sanitários e restauro clássico.";

    document.title = defaultTitle;

    const updateMeta = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", name);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    updateMeta("description", defaultDesc);

    const unsubscribe = subscribeToSiteSettings((settings) => {
      if (lang === "pt" && settings.metaTitle) {
        document.title = settings.metaTitle;
      }
      if (lang === "pt" && settings.metaDescription) {
        updateMeta("description", settings.metaDescription);
      }
      if (settings.metaKeywords) {
        updateMeta("keywords", settings.metaKeywords);
      }
    });
    return () => unsubscribe();
  }, [lang]);

  return null;
}
