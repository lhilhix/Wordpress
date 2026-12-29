import { Mail, Phone, MapPin, Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { useSiteSettings } from "../hooks/useSiteSettings";
import { useLanguage } from "../hooks/useLanguage";

export default function ContactSection() {
  const { settings } = useSiteSettings();
  const { t } = useLanguage();

  const address =
    settings?.address || "R. António Alberto de Sousa 38 Pav.2, 4705-132 Braga, Portugal";

  return (
    <section
      id="contact"
      className="py-24 px-6 bg-white dark:bg-[#17252C] border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15 transition-colors duration-200"
    >
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <div className="micro-label text-[#966D3C] dark:text-[#C99B63] mb-3">
              {t("Contacto & Localização", "Contact & Location")}
            </div>
            <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE] mb-10">
              {t("Fábrica de Braga", "Braga Facility")}
            </h2>

            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#F3F2EE] dark:bg-[#101A1F] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 flex items-center justify-center text-[#B88A52] shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#303E45]/60 dark:text-[#B9C1C3]/60 mb-1">
                    {t("Morada", "Address")}
                  </div>
                  <p className="text-sm font-semibold text-[#17252C] dark:text-[#F3F2EE] leading-snug">
                    {address}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1.5 text-xs font-semibold text-[#966D3C] dark:text-[#C99B63] hover:underline"
                  >
                    {t("Abrir no Google Maps", "Open in Google Maps")} →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#F3F2EE] dark:bg-[#101A1F] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 flex items-center justify-center text-[#B88A52] shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#303E45]/60 dark:text-[#B9C1C3]/60 mb-1">
                    {t("Telefone", "Phone")}
                  </div>
                  <p className="text-sm font-semibold font-mono tabular-nums text-[#17252C] dark:text-[#F3F2EE]">
                    {settings?.contactPhone || "+351 253 695 164"}
                  </p>
                  <p className="text-xs text-[#303E45]/70 dark:text-[#B9C1C3]/70 mt-0.5">
                    {t("Segunda a Sexta · 08:00 – 18:00 WET", "Monday to Friday · 08:00 – 18:00 WET")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#F3F2EE] dark:bg-[#101A1F] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 flex items-center justify-center text-[#B88A52] shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#303E45]/60 dark:text-[#B9C1C3]/60 mb-1">
                    Email
                  </div>
                  <p className="text-sm font-semibold text-[#17252C] dark:text-[#F3F2EE]">
                    {settings?.contactEmail || "geral@bueso.pt"}
                  </p>
                  <p className="text-xs text-[#303E45]/70 dark:text-[#B9C1C3]/70 mt-0.5">
                    {t("Comercial, orçamentos e exportação", "Sales, quotations & export enquiries")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("openQuote", { detail: { enquiryType: "injection" } }))
              }
              className="px-4 py-2.5 text-xs font-semibold border border-[#17252C]/20 dark:border-[#B9C1C3]/25 hover:border-[#B88A52] hover:text-[#B88A52] transition-colors"
            >
              {t("Orçamento Industrial", "Industrial Enquiry")}
            </button>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("openQuote", { detail: { enquiryType: "furniture" } }))
              }
              className="px-4 py-2.5 text-xs font-semibold border border-[#17252C]/20 dark:border-[#B9C1C3]/25 hover:border-[#B88A52] hover:text-[#B88A52] transition-colors"
            >
              {t("Orçamento Produtos", "Product Enquiry")}
            </button>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("openQuote", { detail: { enquiryType: "restoration" } }))
              }
              className="px-4 py-2.5 text-xs font-semibold border border-[#17252C]/20 dark:border-[#B9C1C3]/25 hover:border-[#B88A52] hover:text-[#B88A52] transition-colors"
            >
              {t("Pedido Restauro", "Restoration Enquiry")}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 min-h-[360px] bg-[#EAE8E2] dark:bg-[#101A1F] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 overflow-hidden">
          <iframe
            src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "360px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={t("Localização da Plásticos Bueso em Braga", "Plásticos Bueso Location in Braga")}
            className="grayscale contrast-105 hover:grayscale-0 transition-all duration-500"
          />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { settings } = useSiteSettings();
  const { t } = useLanguage();

  return (
    <footer className="bg-[#17252C] text-[#F3F2EE] border-t border-[#B9C1C3]/15">
      <div className="max-w-screen-2xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          {settings?.logoUrl ? (
            <img
              src={settings.logoUrl}
              alt="Plásticos Bueso"
              className="h-8 w-auto object-contain brightness-0 invert mb-4"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="font-display text-2xl font-extrabold tracking-[-0.03em] mb-3">
              PLÁSTICOS BUESO
            </div>
          )}
          <p className="text-sm text-[#B9C1C3] leading-relaxed max-w-sm">
            {t(
              "Fabricação industrial integrada e acabamento metálico de superfície em Braga, Portugal, desde 1964.",
              "Integrated plastic manufacturing and premium metallic surface finishing in Braga, Portugal, since 1964."
            )}
          </p>
          <div className="flex items-center gap-3 mt-6">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 border border-[#B9C1C3]/25 flex items-center justify-center text-[#B9C1C3] hover:border-[#B88A52] hover:text-[#B88A52] transition-colors"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 border border-[#B9C1C3]/25 flex items-center justify-center text-[#B9C1C3] hover:border-[#B88A52] hover:text-[#B88A52] transition-colors"
            >
              <Instagram size={16} />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B88A52] mb-4">
            {t("Navegação", "Navigation")}
          </div>
          <ul className="space-y-2.5 text-sm text-[#B9C1C3]">
            <li>
              <Link to="/servicos" className="hover:text-white transition-colors">
                {t("Soluções Industriais", "Industrial Solutions")}
              </Link>
            </li>
            <li>
              <Link to="/catalogo" className="hover:text-white transition-colors">
                {t("Produtos & Catálogo", "Products & Catalogue")}
              </Link>
            </li>
            <li>
              <Link to="/projetos" className="hover:text-white transition-colors">
                {t("Projetos", "Projects")}
              </Link>
            </li>
            <li>
              <Link to="/restauro" className="hover:text-white transition-colors">
                {t("Restauro Clássico", "Specialist Restoration")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B88A52] mb-4">
            {t("Empresa & Ferramentas", "Company & Tools")}
          </div>
          <ul className="space-y-2.5 text-sm text-[#B9C1C3]">
            <li>
              <Link to="/about" className="hover:text-white transition-colors">
                {t("Sobre Nós (1964)", "About Us (1964)")}
              </Link>
            </li>
            <li>
              <Link to="/calculadora" className="hover:text-white transition-colors">
                {t("Calculadora de Injeção", "Injection Quote Calculator")}
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-white transition-colors">
                {t("Área de Gestão", "Admin Portal")}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#B9C1C3]/12">
        <div className="max-w-screen-2xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B9C1C3]/75">
          <span>© {new Date().getFullYear()} Plásticos Bueso · Braga, Portugal</span>
          <span className="font-mono text-[11px]">
            {t("Injeção · Galvanoplastia · Metalização a Vácuo", "Injection · Galvanoplasty · Vacuum Metallization")}
          </span>
        </div>
      </div>
    </footer>
  );
}
