import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Copy, Paperclip, Trash2, X } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import { useQuoteBasket } from "../hooks/useQuoteBasket";

export type EnquiryType =
  | "injection"
  | "galvanoplasty"
  | "metallization"
  | "furniture"
  | "restoration";

export interface QuotePrefill {
  enquiryType?: EnquiryType;
  sector?: string;
  message?: string;
  fromBasket?: boolean;
}

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefill?: QuotePrefill | null;
}

const ENQUIRY_TYPES: { id: EnquiryType; pt: string; en: string }[] = [
  { id: "injection", pt: "Injeção de Plásticos", en: "Plastic Injection" },
  { id: "galvanoplasty", pt: "Cromagem / Galvanoplastia", en: "Plastic Chrome Plating" },
  { id: "metallization", pt: "Metalização a Vácuo", en: "Vacuum Metallization" },
  { id: "furniture", pt: "Componentes de Mobiliário", en: "Furniture Components" },
  { id: "restoration", pt: "Restauro Clássico", en: "Classic Restoration" },
];

const QUANTITY_RANGES = [
  { id: "under_1k", pt: "< 1.000", en: "Under 1,000" },
  { id: "1k_5k", pt: "1.000–5.000", en: "1,000–5,000" },
  { id: "5k_20k", pt: "5.000–20.000", en: "5,000–20,000" },
  { id: "over_20k", pt: "> 20.000", en: "Over 20,000" },
  { id: "tbd", pt: "A definir", en: "Not determined" },
];

function generateReference(): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `PB-${new Date().getFullYear()}-${random}`;
}

export default function QuoteModal({ isOpen, onClose, prefill }: QuoteModalProps) {
  const { lang, t } = useLanguage();
  const { clearBasket } = useQuoteBasket();
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [clearBasketOnSubmit, setClearBasketOnSubmit] = useState(true);

  const [enquiryType, setEnquiryType] = useState<EnquiryType>("injection");
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [quantityRange, setQuantityRange] = useState("1k_5k");
  const [materialOrModel, setMaterialOrModel] = useState("");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<{ name: string; size: number }[]>([]);

  useEffect(() => {
    if (isOpen) {
      setSubmittedRef(null);
      setCopiedRef(false);
      setCopiedSummary(false);
      setClearBasketOnSubmit(Boolean(prefill?.fromBasket));
      setEnquiryType(prefill?.enquiryType || "injection");
      setMessage(prefill?.message || "");
      setFiles([]);
      setMaterialOrModel("");
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files ? Array.from(e.target.files) : [];
    const selected = fileList.map((f: File) => ({
      name: f.name,
      size: f.size,
    }));
    setFiles((prev) => [...prev, ...selected].slice(0, 6));
    e.target.value = "";
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = generateReference();
    if (prefill?.fromBasket && clearBasketOnSubmit) {
      clearBasket();
    }
    setSubmittedRef(ref);
  };

  const handleCopyRef = async () => {
    if (!submittedRef) return;
    try {
      await navigator.clipboard.writeText(submittedRef);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1800);
    } catch {
      setCopiedRef(false);
    }
  };

  const handleCopyFullSummary = async () => {
    if (!submittedRef) return;
    const typeObj = ENQUIRY_TYPES.find((et) => et.id === enquiryType);
    const qtyObj = QUANTITY_RANGES.find((qr) => qr.id === quantityRange);
    const lines = [
      `Plásticos Bueso — ${submittedRef}`,
      `${t("Tipo", "Type")}: ${typeObj ? (lang === "pt" ? typeObj.pt : typeObj.en) : enquiryType}`,
      company ? `${t("Empresa", "Company")}: ${company}` : "",
      `${t("Contacto", "Contact")}: ${contactName} (${email})`,
      enquiryType !== "restoration" && qtyObj
        ? `${t("Quantidade", "Quantity")}: ${lang === "pt" ? qtyObj.pt : qtyObj.en}`
        : "",
      materialOrModel ? `${dynamicFieldLabel}: ${materialOrModel}` : "",
      files.length > 0 ? `${t("Anexos", "Attachments")}: ${files.map((f) => f.name).join(", ")}` : "",
      "",
      message,
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  const dynamicFieldLabel =
    enquiryType === "restoration"
      ? t("Marca, Modelo e Ano do Veículo", "Vehicle Make, Model & Year")
      : enquiryType === "furniture"
        ? t("Referências / Acabamento Pretendido", "References / Preferred Finish")
        : enquiryType === "injection"
          ? t("Material / Resina (se definido)", "Material / Polymer (if known)")
          : t("Substrato da Peça e Acabamento", "Part Substrate & Target Finish");

  const dynamicFieldPlaceholder =
    enquiryType === "restoration"
      ? t("Ex: Mercedes-Benz W123, 1981 — refletor dianteiro", "e.g. Porsche 911 SC, 1982 — headlight reflector")
      : enquiryType === "furniture"
        ? t("Ex: Cromado, Bronze Escovado, Preto Mate...", "e.g. Chrome, Brushed Bronze, Matte Black...")
        : t("Ex: ABS, PC/ABS, PA66 GF30...", "e.g. ABS, PC/ABS, PA66 GF30...");

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#101A1F]/80 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="smart-quote-title"
            className="relative bg-[#F3F2EE] dark:bg-[#17252C] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-[#17252C] px-6 sm:px-8 py-6 flex justify-between items-center text-[#F3F2EE] shrink-0 border-b border-[#B9C1C3]/15">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B88A52] mb-1">
                  {t("Pedido de Orçamento B2B", "B2B Quotation Request")}
                </div>
                <h2 id="smart-quote-title" className="text-xl sm:text-2xl font-bold tracking-tight">
                  {t("Solicitar Avaliação Técnica", "Request Technical Quotation")}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-[#B9C1C3] hover:text-white transition-colors p-2"
                aria-label={t("Fechar", "Close")}
              >
                <X size={22} />
              </button>
            </div>

            {submittedRef ? (
              <div className="p-8 sm:p-12 text-center flex flex-col items-center justify-center gap-4">
                <div className="w-14 h-14 bg-[#B88A52]/15 text-[#B88A52] flex items-center justify-center">
                  <Check size={28} />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE]">
                  {t("Pedido Registado", "Enquiry Registered")}
                </h3>
                <p className="text-sm text-[#303E45]/80 dark:text-[#B9C1C3]/80 max-w-md leading-relaxed">
                  {t(
                    "Obrigado pelo seu contacto. Utilize a referência abaixo em comunicações futuras com a nossa equipa técnica em Braga.",
                    "Thank you for your enquiry. Please cite the reference below in follow-up communications with our Braga engineering team."
                  )}
                </p>
                <div className="mt-2 inline-flex items-center gap-3 px-4 py-2.5 bg-white dark:bg-[#101A1F] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 font-mono text-sm font-semibold tabular-nums text-[#17252C] dark:text-[#F3F2EE]">
                  <span>{submittedRef}</span>
                  <button
                    type="button"
                    onClick={handleCopyRef}
                    className="text-[#B88A52] hover:text-[#17252C] dark:hover:text-white transition-colors"
                    aria-label={t("Copiar referência", "Copy reference")}
                  >
                    {copiedRef ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>
                <p className="text-[11px] text-[#303E45]/60 dark:text-[#B9C1C3]/60 mt-1">
                  {t(
                    "Demonstração interativa: nenhum email automático foi enviado.",
                    "Interactive preview: no external email was dispatched."
                  )}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                  <button
                    type="button"
                    onClick={handleCopyFullSummary}
                    className="inline-flex items-center gap-2 border border-[#17252C]/20 dark:border-[#B9C1C3]/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] hover:border-[#B88A52] transition-colors"
                  >
                    {copiedSummary ? <Check size={14} className="text-[#B88A52]" /> : <Copy size={14} />}
                    {copiedSummary
                      ? t("Resumo Copiado", "Summary Copied")
                      : t("Copiar Resumo", "Copy Summary")}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="bg-[#17252C] dark:bg-[#F3F2EE] text-[#F3F2EE] dark:text-[#17252C] px-8 py-3 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#B88A52] hover:text-white dark:hover:bg-[#B88A52] dark:hover:text-white transition-colors"
                  >
                    {t("Concluir", "Done")}
                  </button>
                </div>
              </div>
            ) : (
              <form className="p-6 sm:p-8 overflow-y-auto custom-scrollbar space-y-6" onSubmit={handleSubmit}>
                {/* Dynamic Enquiry Type Selector */}
                <div>
                  <label className="block text-xs font-semibold text-[#17252C] dark:text-[#F3F2EE] mb-2.5">
                    {t("Tipo de Pedido", "What are you looking for?")}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ENQUIRY_TYPES.map((type) => {
                      const active = enquiryType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setEnquiryType(type.id)}
                          className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? "bg-[#17252C] text-[#F3F2EE] border-[#17252C] dark:bg-[#B88A52] dark:text-white dark:border-[#B88A52]"
                              : "bg-white dark:bg-[#101A1F] text-[#303E45] dark:text-[#B9C1C3] border-[#17252C]/15 dark:border-[#B9C1C3]/20 hover:border-[#B88A52]"
                          }`}
                        >
                          {lang === "pt" ? type.pt : type.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Company / Contact / Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="quote-company" className="block text-xs font-medium text-[#303E45] dark:text-[#B9C1C3] mb-1.5">
                      {t("Empresa", "Company name")}
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      required={enquiryType !== "restoration"}
                      placeholder={t("Nome da empresa", "Company Ltd.")}
                      className="w-full bg-white dark:bg-[#101A1F] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 px-3.5 py-2.5 text-sm text-[#17252C] dark:text-[#F3F2EE] focus:border-[#B88A52] outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-name" className="block text-xs font-medium text-[#303E45] dark:text-[#B9C1C3] mb-1.5">
                      {t("Nome de Contacto", "Contact name")}
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      required
                      placeholder={t("João Silva", "Full name")}
                      className="w-full bg-white dark:bg-[#101A1F] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 px-3.5 py-2.5 text-sm text-[#17252C] dark:text-[#F3F2EE] focus:border-[#B88A52] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="quote-email" className="block text-xs font-medium text-[#303E45] dark:text-[#B9C1C3] mb-1.5">
                      {t("Email Profissional", "Business email")}
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="nome@empresa.pt"
                      className="w-full bg-white dark:bg-[#101A1F] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 px-3.5 py-2.5 text-sm text-[#17252C] dark:text-[#F3F2EE] focus:border-[#B88A52] outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-dynamic" className="block text-xs font-medium text-[#303E45] dark:text-[#B9C1C3] mb-1.5">
                      {dynamicFieldLabel}
                    </label>
                    <input
                      id="quote-dynamic"
                      type="text"
                      value={materialOrModel}
                      onChange={(e) => setMaterialOrModel(e.target.value)}
                      placeholder={dynamicFieldPlaceholder}
                      className="w-full bg-white dark:bg-[#101A1F] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 px-3.5 py-2.5 text-sm text-[#17252C] dark:text-[#F3F2EE] focus:border-[#B88A52] outline-none"
                    />
                  </div>
                </div>

                {/* Estimated Quantity */}
                {enquiryType !== "restoration" && (
                  <div>
                    <label className="block text-xs font-medium text-[#303E45] dark:text-[#B9C1C3] mb-2">
                      {t("Quantidade Estimada", "Estimated quantity")}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {QUANTITY_RANGES.map((qty) => (
                        <button
                          key={qty.id}
                          type="button"
                          onClick={() => setQuantityRange(qty.id)}
                          className={`px-3 py-1.5 text-xs font-mono tabular-nums border transition-colors whitespace-nowrap ${
                            quantityRange === qty.id
                              ? "bg-[#B88A52] text-white border-[#B88A52]"
                              : "bg-white dark:bg-[#101A1F] text-[#303E45] dark:text-[#B9C1C3] border-[#17252C]/15 dark:border-[#B9C1C3]/20 hover:border-[#B88A52]"
                          }`}
                        >
                          {lang === "pt" ? qty.pt : qty.en}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Details */}
                <div>
                  <label htmlFor="quote-details" className="block text-xs font-medium text-[#303E45] dark:text-[#B9C1C3] mb-1.5">
                    {t("Detalhes do Projeto / Especificações", "Project details / Specifications")}
                  </label>
                  <textarea
                    id="quote-details"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t(
                      "Descreva aplicação, dimensões, tolerâncias ou referências do catálogo...",
                      "Describe application, dimensions, tolerances, or catalogue references..."
                    )}
                    className="w-full bg-white dark:bg-[#101A1F] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 px-3.5 py-2.5 text-xs font-mono leading-relaxed text-[#17252C] dark:text-[#F3F2EE] focus:border-[#B88A52] outline-none min-h-[120px] resize-y"
                  />
                </div>

                {/* File Attachments (STEP, STL, PDF, Images) */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-[#303E45] dark:text-[#B9C1C3]">
                      {t("Anexos Técnicos (STEP, STL, PDF, Fotos)", "Technical Attachments (STEP, STL, PDF, Images)")}
                    </span>
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B88A52] hover:underline cursor-pointer">
                      <Paperclip size={13} />
                      {t("Adicionar ficheiro", "Attach file")}
                      <input
                        type="file"
                        multiple
                        accept=".step,.stp,.stl,.pdf,.png,.jpg,.jpeg"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {files.length > 0 && (
                    <div className="space-y-1.5">
                      {files.map((file, idx) => (
                        <div
                          key={`${file.name}-${idx}`}
                          className="flex items-center justify-between px-3 py-2 bg-white dark:bg-[#101A1F] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 text-xs font-mono"
                        >
                          <span className="truncate mr-3 text-[#17252C] dark:text-[#F3F2EE]">
                            {file.name} ({Math.max(1, Math.round(file.size / 1024))} KB)
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveFile(idx)}
                            className="text-[#303E45]/50 hover:text-red-500 transition-colors"
                            aria-label={t("Remover ficheiro", "Remove file")}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {prefill?.fromBasket && (
                  <label className="flex items-center gap-2.5 text-xs text-[#303E45] dark:text-[#B9C1C3] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={clearBasketOnSubmit}
                      onChange={(e) => setClearBasketOnSubmit(e.target.checked)}
                      className="w-4 h-4 accent-[#B88A52]"
                    />
                    <span>
                      {t(
                        "Limpar a lista de orçamento após registar este pedido",
                        "Clear quotation basket after submitting this enquiry"
                      )}
                    </span>
                  </label>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#B88A52] hover:bg-[#9A7140] text-white py-4 px-6 font-semibold text-xs uppercase tracking-[0.14em] transition-colors"
                >
                  {t("Enviar Pedido de Orçamento", "Submit Quotation Request")}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
