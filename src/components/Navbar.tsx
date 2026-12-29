import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import QuoteModal, { QuotePrefill } from "./QuoteModal";
import { useSiteSettings } from "../hooks/useSiteSettings";
import { useTheme } from "../hooks/useTheme";
import { useLanguage } from "../hooks/useLanguage";
import { useQuoteBasket } from "../hooks/useQuoteBasket";

export default function Navbar() {
  const { settings } = useSiteSettings();
  const { isDark, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLanguage();
  const { totalItemsCount, setIsDrawerOpen } = useQuoteBasket();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleOpenQuote = (event: Event) => {
      const customEvent = event as CustomEvent<QuotePrefill | undefined>;
      setQuotePrefill(customEvent.detail ?? null);
      setIsQuoteOpen(true);
    };
    window.addEventListener("openQuote", handleOpenQuote);
    return () => window.removeEventListener("openQuote", handleOpenQuote);
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const navLinks = [
    { name: t("Soluções", "Solutions"), href: "/servicos" },
    { name: t("Produtos", "Products"), href: "/catalogo" },
    { name: t("Projetos", "Projects"), href: "/projetos" },
    { name: t("Restauro", "Restoration"), href: "/restauro" },
    { name: t("Empresa", "Company"), href: "/about" },
  ];

  const isActive = (path: string) => {
    if (path === "/servicos") {
      return location.pathname === "/servicos" || location.pathname === "/solucoes-industriais" || location.pathname === "/calculadora";
    }
    if (path === "/catalogo") {
      return location.pathname === "/catalogo" || location.pathname === "/produtos";
    }
    if (path === "/about") {
      return location.pathname === "/about" || location.pathname === "/empresa";
    }
    return location.pathname === path;
  };

  return (
    <>
      <header className="h-[72px]">
        <nav
          className={`fixed w-full top-0 z-50 bg-[#F3F2EE]/95 dark:bg-[#101A1F]/95 backdrop-blur-md border-b border-[#17252C]/10 dark:border-[#B9C1C3]/15 transition-all duration-200 ${
            isScrolled ? "shadow-sm" : ""
          }`}
        >
          <div className="max-w-screen-2xl mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
            {/* Zone 1: Single clean wordmark */}
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 group whitespace-nowrap shrink-0"
            >
              {settings?.logoUrl ? (
                <img
                  src={settings.logoUrl}
                  alt="Plásticos Bueso"
                  className="h-7 w-auto object-contain dark:brightness-110"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="font-display font-extrabold text-xl tracking-[-0.03em] text-[#17252C] dark:text-[#F3F2EE] whitespace-nowrap">
                  BUESO
                </span>
              )}
            </Link>

            {/* Zone 2: Concise single-line navigation links */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors relative py-1 ${
                    isActive(link.href)
                      ? "text-[#17252C] dark:text-[#F3F2EE] after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#B88A52]"
                      : "text-[#303E45]/80 dark:text-[#B9C1C3]/80 hover:text-[#17252C] dark:hover:text-[#F3F2EE]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Zone 3: Language + Theme + Basket + Primary CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <button
                id="lang-toggle-btn"
                type="button"
                onClick={toggleLang}
                className="px-2.5 py-1.5 text-[11px] font-mono font-medium uppercase tracking-wider text-[#303E45] dark:text-[#B9C1C3] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 hover:border-[#B88A52] hover:text-[#17252C] dark:hover:text-[#F3F2EE] transition-colors whitespace-nowrap shrink-0"
                aria-label={t("Mudar idioma para Inglês", "Switch language to Portuguese")}
              >
                {lang === "pt" ? "EN" : "PT"}
              </button>

              <button
                id="theme-toggle-btn"
                type="button"
                onClick={toggleTheme}
                className="p-2 text-[#303E45] dark:text-[#B9C1C3] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 hover:border-[#B88A52] hover:text-[#17252C] dark:hover:text-[#F3F2EE] transition-colors flex items-center justify-center shrink-0"
                aria-label={isDark ? t("Modo claro", "Light mode") : t("Modo escuro", "Dark mode")}
              >
                {isDark ? <Sun size={16} className="text-[#B88A52]" /> : <Moon size={16} />}
              </button>

              <button
                id="basket-toggle-btn"
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="p-2 text-[#303E45] dark:text-[#B9C1C3] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 hover:border-[#B88A52] hover:text-[#17252C] dark:hover:text-[#F3F2EE] transition-colors flex items-center gap-1.5 shrink-0"
                aria-label={t("Abrir lista de orçamento", "Open quotation basket")}
              >
                <ShoppingBag size={16} />
                {totalItemsCount > 0 && (
                  <span className="text-[11px] font-mono font-semibold tabular-nums text-[#B88A52]">
                    {totalItemsCount}
                  </span>
                )}
              </button>

              <button
                id="header-quote-btn"
                type="button"
                onClick={() => {
                  setQuotePrefill(null);
                  setIsQuoteOpen(true);
                }}
                className="bg-[#17252C] dark:bg-[#B88A52] text-[#F3F2EE] px-5 py-2.5 text-xs font-semibold tracking-wide hover:bg-[#B88A52] dark:hover:bg-[#9A7140] transition-colors whitespace-nowrap shrink-0"
              >
                {t("Pedir Orçamento", "Request Quote")}
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                className="px-2 py-1.5 text-[11px] font-mono font-medium uppercase border border-[#17252C]/15 dark:border-[#B9C1C3]/20 text-[#17252C] dark:text-[#F3F2EE]"
                aria-label={t("Mudar idioma", "Switch language")}
              >
                {lang === "pt" ? "EN" : "PT"}
              </button>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="p-2 border border-[#17252C]/15 dark:border-[#B9C1C3]/20 text-[#17252C] dark:text-[#F3F2EE] flex items-center gap-1"
                aria-label={t("Lista de orçamento", "Quotation basket")}
              >
                <ShoppingBag size={17} />
                {totalItemsCount > 0 && (
                  <span className="text-[11px] font-mono font-semibold text-[#B88A52] tabular-nums">
                    {totalItemsCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 border border-[#17252C]/15 dark:border-[#B9C1C3]/20 text-[#17252C] dark:text-[#F3F2EE]"
                aria-label={isDark ? t("Modo claro", "Light mode") : t("Modo escuro", "Dark mode")}
              >
                {isDark ? <Sun size={17} className="text-[#B88A52]" /> : <Moon size={17} />}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="p-1.5 text-[#17252C] dark:text-[#F3F2EE]"
                aria-label={t("Abrir menu", "Toggle menu")}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden absolute top-[72px] left-0 w-full bg-[#F3F2EE] dark:bg-[#17252C] border-b border-[#17252C]/12 dark:border-[#B9C1C3]/15 p-6 flex flex-col gap-1 shadow-xl"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`py-3 text-base font-medium border-b border-[#17252C]/8 dark:border-[#B9C1C3]/10 ${
                      isActive(link.href)
                        ? "text-[#B88A52]"
                        : "text-[#17252C] dark:text-[#F3F2EE]"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/calculadora"
                  onClick={() => setIsOpen(false)}
                  className="py-3 text-base font-medium border-b border-[#17252C]/8 dark:border-[#B9C1C3]/10 text-[#17252C] dark:text-[#F3F2EE]"
                >
                  {t("Calculadora de Injeção", "Injection Calculator")}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setQuotePrefill(null);
                    setIsQuoteOpen(true);
                  }}
                  className="mt-4 w-full bg-[#17252C] dark:bg-[#B88A52] text-[#F3F2EE] py-3.5 text-xs font-semibold uppercase tracking-[0.12em]"
                >
                  {t("Pedir Orçamento", "Request Quote")}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => {
          setIsQuoteOpen(false);
          setQuotePrefill(null);
        }}
        prefill={quotePrefill}
      />
    </>
  );
}
