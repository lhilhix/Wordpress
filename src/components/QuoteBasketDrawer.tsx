import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Copy, Download, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useQuoteBasket } from "../hooks/useQuoteBasket";
import { useLanguage } from "../hooks/useLanguage";

export default function QuoteBasketDrawer() {
  const {
    items,
    totalUnits,
    isDrawerOpen,
    setIsDrawerOpen,
    updateItemQty,
    updateItemNotes,
    removeItem,
    clearBasket,
    formatBasketSummary,
  } = useQuoteBasket();
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isDrawerOpen, setIsDrawerOpen]);

  const handleCopy = async () => {
    const text = formatBasketSummary(lang);
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadSheet = () => {
    const summary = formatBasketSummary(lang);
    if (!summary) return;
    const blob = new Blob([summary], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `plasticos-bueso-orcamento-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSubmitBasket = () => {
    const summary = formatBasketSummary(lang);
    setIsDrawerOpen(false);
    window.dispatchEvent(
      new CustomEvent("openQuote", {
        detail: {
          enquiryType: "furniture",
          sector: "Bens de Consumo",
          message: summary,
          fromBasket: true,
        },
      })
    );
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-[95] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsDrawerOpen(false)}
            className="absolute inset-0 bg-[#17252C]/70 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={t("Lista de Orçamento", "Quotation Basket")}
            className="relative w-full max-w-lg h-full bg-[#F3F2EE] dark:bg-[#17252C] border-l border-[#17252C]/12 dark:border-[#B9C1C3]/15 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#17252C]/12 dark:border-[#B9C1C3]/15 flex items-center justify-between bg-[#17252C] text-[#F3F2EE]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-[#B88A52]" />
                <div>
                  <h2 className="text-base font-bold tracking-tight">
                    {t("Lista de Orçamento", "Quotation Basket")}
                  </h2>
                  <p className="text-[11px] font-mono text-[#B9C1C3] tabular-nums">
                    {items.length} {t("referências", "references")} · {totalUnits.toLocaleString("pt-PT")}{" "}
                    {t("un. estimadas", "est. units")}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label={t("Fechar lista", "Close basket")}
                className="p-2 text-[#B9C1C3] hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
              {items.length === 0 ? (
                <div className="py-20 text-center">
                  <ShoppingBag
                    size={36}
                    className="mx-auto mb-4 text-[#303E45]/35 dark:text-[#B9C1C3]/35"
                  />
                  <h3 className="text-base font-semibold text-[#17252C] dark:text-[#F3F2EE] mb-2">
                    {t("A sua lista está vazia", "Your quotation list is empty")}
                  </h3>
                  <p className="text-sm text-[#303E45]/75 dark:text-[#B9C1C3]/75 max-w-xs mx-auto">
                    {t(
                      "Selecione componentes no catálogo e adicione-os com o acabamento e quantidade pretendidos.",
                      "Select components in the catalogue and add them with your chosen finish and quantity."
                    )}
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="bg-white dark:bg-[#101A1F] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 p-4 flex gap-4"
                  >
                    <div className="w-20 h-20 bg-[#EAE8E2] dark:bg-[#1F2E36] shrink-0 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono text-[#B88A52] truncate">
                            {item.reference}
                          </div>
                          <h3 className="text-sm font-semibold text-[#17252C] dark:text-[#F3F2EE] truncate">
                            {item.name}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={t("Remover item", "Remove item")}
                          className="text-[#303E45]/50 hover:text-red-600 dark:text-[#B9C1C3]/50 dark:hover:text-red-400 transition-colors p-1 shrink-0"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="text-xs text-[#303E45]/75 dark:text-[#B9C1C3]/75 mt-1">
                        {item.finish} · {item.dimension}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#17252C]/15 dark:border-[#B9C1C3]/20">
                          <button
                            type="button"
                            onClick={() => updateItemQty(item.key, item.quantity - 1)}
                            aria-label={t("Diminuir caixas", "Decrease boxes")}
                            className="p-1.5 hover:bg-[#F3F2EE] dark:hover:bg-[#1F2E36] transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-3 text-xs font-mono font-semibold tabular-nums">
                            {item.quantity} {t("cx", "box")}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateItemQty(item.key, item.quantity + 1)}
                            aria-label={t("Aumentar caixas", "Increase boxes")}
                            className="p-1.5 hover:bg-[#F3F2EE] dark:hover:bg-[#1F2E36] transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="text-[11px] font-mono tabular-nums text-[#303E45]/70 dark:text-[#B9C1C3]/70">
                          {(item.quantity * item.unitsPerBox).toLocaleString("pt-PT")} {t("un.", "pcs")}
                        </span>
                      </div>

                      <input
                        type="text"
                        value={item.notes || ""}
                        onChange={(e) => updateItemNotes(item.key, e.target.value)}
                        placeholder={t("Notas opcionais (ex: cor, embalagem)...", "Optional notes (e.g. packaging)...")}
                        className="mt-2.5 w-full bg-transparent border-b border-[#17252C]/12 dark:border-[#B9C1C3]/15 py-1 text-xs text-[#17252C] dark:text-[#F3F2EE] placeholder:text-[#303E45]/45 dark:placeholder:text-[#B9C1C3]/40 focus:border-[#B88A52] outline-none"
                      />
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Actions */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[#17252C]/12 dark:border-[#B9C1C3]/15 bg-white dark:bg-[#101A1F] space-y-3">
                <p className="text-[11px] leading-relaxed text-[#303E45]/75 dark:text-[#B9C1C3]/75">
                  {t(
                    "Esta lista gera um pedido de orçamento (não constitui encomenda final). Preços e disponibilidade serão confirmados pela equipa comercial.",
                    "This list submits a quotation request only (not a binding order). Pricing and availability will be confirmed by our sales team."
                  )}
                </p>

                <button
                  type="button"
                  onClick={handleSubmitBasket}
                  className="w-full bg-[#B88A52] hover:bg-[#9A7140] text-white py-3.5 px-5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors flex items-center justify-center gap-2"
                >
                  {t("Submeter Pedido de Orçamento", "Submit Quotation Request")}
                  <ArrowRight size={15} />
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="border border-[#17252C]/15 dark:border-[#B9C1C3]/20 py-2.5 px-3 text-[11px] font-medium text-[#17252C] dark:text-[#F3F2EE] hover:border-[#B88A52] transition-colors flex items-center justify-center gap-1.5"
                  >
                    {copied ? <Check size={13} className="text-[#B88A52]" /> : <Copy size={13} />}
                    {copied ? t("Copiado", "Copied") : t("Copiar Lista", "Copy List")}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSheet}
                    className="border border-[#17252C]/15 dark:border-[#B9C1C3]/20 py-2.5 px-3 text-[11px] font-medium text-[#17252C] dark:text-[#F3F2EE] hover:border-[#B88A52] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Download size={13} />
                    {t("Descarregar Ficha", "Export Sheet")}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={clearBasket}
                  className="w-full text-center text-[11px] text-[#303E45]/60 dark:text-[#B9C1C3]/60 hover:text-red-600 dark:hover:text-red-400 transition-colors pt-1"
                >
                  {t("Limpar lista", "Clear basket")}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
