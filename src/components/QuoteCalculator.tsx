import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Copy, RotateCcw, SlidersHorizontal } from "lucide-react";
import {
  CAVITY_OPTIONS,
  COMPLEXITY_LEVELS,
  CavityCount,
  ComplexityId,
  FINISH_OPTIONS,
  FinishId,
  MATERIALS,
  MaterialId,
  QuoteInputs,
  SECTORS,
  SECTOR_LABELS_EN,
  SectorId,
  VOLUME_PRESETS,
  buildQuoteSummaryText,
  calculateInjectionQuote,
  formatEUR,
  formatNumber,
} from "../utils/quoteCalculator";
import { useLanguage } from "../hooks/useLanguage";

const DEFAULT_INPUTS: QuoteInputs = {
  materialId: "abs",
  cavityCount: 2,
  volume: 25000,
  complexityId: "moderate",
  partWeightGrams: 35,
  finishId: "as_molded",
  sector: "Automóvel",
};

const MIN_LOG_VOL = Math.log(500);
const MAX_LOG_VOL = Math.log(500000);

function volumeToSlider(volume: number): number {
  const clamped = Math.max(500, Math.min(500000, volume));
  return Math.round(((Math.log(clamped) - MIN_LOG_VOL) / (MAX_LOG_VOL - MIN_LOG_VOL)) * 1000);
}

function sliderToVolume(sliderVal: number): number {
  const raw = Math.exp(MIN_LOG_VOL + (sliderVal / 1000) * (MAX_LOG_VOL - MIN_LOG_VOL));
  if (raw < 2000) return Math.round(raw / 50) * 50;
  if (raw < 10000) return Math.round(raw / 250) * 250;
  if (raw < 50000) return Math.round(raw / 1000) * 1000;
  if (raw < 200000) return Math.round(raw / 5000) * 5000;
  return Math.round(raw / 10000) * 10000;
}

const BREAKDOWN_COLORS = [
  "bg-[#B88A52]",
  "bg-[#17252C] dark:bg-[#F3F2EE]",
  "bg-[#303E45] dark:bg-[#B9C1C3]",
  "bg-[#B9C1C3] dark:bg-[#303E45]",
];

interface QuoteCalculatorProps {
  compactHeader?: boolean;
}

export default function QuoteCalculator({ compactHeader = false }: QuoteCalculatorProps) {
  const { lang, t } = useLanguage();
  const [inputs, setInputs] = useState<QuoteInputs>(DEFAULT_INPUTS);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => calculateInjectionQuote(inputs), [inputs]);

  const maxAmortizedTier = useMemo(
    () => Math.max(...result.volumeTiers.map((tier) => tier.amortizedUnitPrice)),
    [result.volumeTiers]
  );

  const handleMaterialChange = (materialId: MaterialId) => {
    setInputs((prev) => ({ ...prev, materialId }));
  };

  const handleCavityChange = (cavityCount: CavityCount) => {
    setInputs((prev) => ({ ...prev, cavityCount }));
  };

  const handleComplexityChange = (complexityId: ComplexityId) => {
    setInputs((prev) => ({ ...prev, complexityId }));
  };

  const handleFinishChange = (finishId: FinishId) => {
    setInputs((prev) => ({ ...prev, finishId }));
  };

  const handleSectorChange = (sector: SectorId) => {
    setInputs((prev) => ({ ...prev, sector }));
  };

  const handleVolumeInput = (raw: string) => {
    const parsed = parseInt(raw.replace(/[^\d]/g, ""), 10);
    if (Number.isNaN(parsed)) return;
    setInputs((prev) => ({ ...prev, volume: Math.max(500, Math.min(2000000, parsed)) }));
  };

  const handleWeightChange = (weight: number) => {
    setInputs((prev) => ({
      ...prev,
      partWeightGrams: Math.max(1, Math.min(2500, Math.round(weight))),
    }));
  };

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
  };

  const handleCopySummary = async () => {
    const text = buildQuoteSummaryText(result, inputs.sector, lang);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleRequestOfficialQuote = () => {
    const message = buildQuoteSummaryText(result, inputs.sector, lang);
    window.dispatchEvent(
      new CustomEvent("openQuote", {
        detail: {
          enquiryType: "injection",
          sector: inputs.sector,
          message,
        },
      })
    );
  };

  const hasSuboptimalCavities = result.optimalCavities !== inputs.cavityCount;
  const activeComplexityLabel =
    lang === "en" ? result.complexity.labelEn : result.complexity.label;

  return (
    <section
      id="quote-calculator"
      className="py-20 md:py-24 px-6 bg-[#F3F2EE] dark:bg-[#101A1F] border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15 transition-colors duration-200"
    >
      <div className="max-w-screen-2xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#17252C]/10 dark:border-[#B9C1C3]/15">
          <div className="max-w-2xl">
            <div className="micro-label text-[#966D3C] dark:text-[#C99B63] mb-3">
              {compactHeader
                ? t("Simulador Técnico", "Technical Estimator")
                : t("Estimativa Instantânea", "Instant Estimate")}
            </div>
            <h2 className="display-medium text-[#17252C] dark:text-[#F3F2EE]">
              {t("Calculadora de Orçamento", "Injection Quote Calculator")}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#303E45]/80 dark:text-[#B9C1C3]/80 leading-relaxed max-w-xl">
              {t(
                "Configure material, número de cavidades, volume de produção e complexidade da peça para obter uma estimativa indicativa de molde, preço unitário e prazo de entrega.",
                "Configure polymer material, cavity count, expected volume, and part complexity for an indicative tooling, unit price, and lead-time estimate."
              )}
            </p>
          </div>
          <button
            id="calc-reset-btn"
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#17252C]/20 dark:border-[#B9C1C3]/25 text-xs font-semibold uppercase tracking-wider text-[#17252C] dark:text-[#F3F2EE] hover:border-[#B88A52] hover:text-[#966D3C] dark:hover:text-[#C99B63] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <RotateCcw size={14} />
            {t("Repor Valores", "Reset Values")}
          </button>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-12">
            {/* 01. Material */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE]">
                  01. {t("Material Termoplástico", "Thermoplastic Material")}
                </h3>
                <span className="text-xs font-mono text-[#303E45]/70 dark:text-[#B9C1C3]/70 tabular-nums whitespace-nowrap">
                  {result.material.code} · {formatEUR(result.material.pricePerKg, 2, lang)}/kg
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {MATERIALS.map((mat) => {
                  const active = inputs.materialId === mat.id;
                  return (
                    <button
                      key={mat.id}
                      id={`calc-mat-${mat.id}`}
                      type="button"
                      onClick={() => handleMaterialChange(mat.id)}
                      className={`text-left p-4 border transition-colors ${
                        active
                          ? "bg-[#17252C] text-[#F3F2EE] border-[#17252C] dark:bg-[#B88A52] dark:text-white dark:border-[#B88A52]"
                          : "bg-white dark:bg-[#17252C] text-[#17252C] dark:text-[#F3F2EE] border-[#17252C]/12 dark:border-[#B9C1C3]/15 hover:border-[#B88A52]"
                      }`}
                      aria-pressed={active}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-bold text-sm tracking-tight">{mat.code}</span>
                        <span
                          className={`text-[11px] font-mono tabular-nums ${
                            active
                              ? "text-[#F3F2EE]/80"
                              : "text-[#303E45]/60 dark:text-[#B9C1C3]/60"
                          }`}
                        >
                          {formatEUR(mat.pricePerKg, 2, lang)}
                        </span>
                      </div>
                      <div
                        className={`text-xs leading-snug line-clamp-1 ${
                          active
                            ? "text-[#F3F2EE]/85"
                            : "text-[#303E45]/75 dark:text-[#B9C1C3]/75"
                        }`}
                      >
                        {lang === "en" ? mat.nameEn : mat.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 text-xs text-[#303E45]/75 dark:text-[#B9C1C3]/75 flex flex-wrap gap-x-3 gap-y-1">
                <span>
                  {t("Aplicações", "Applications")}:{" "}
                  {lang === "en" ? result.material.applicationEn : result.material.application}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {t("Operação", "Operating range")}: {result.material.tempRange}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {t("Densidade", "Density")}: {result.material.density} g/cm³
                </span>
              </div>
            </div>

            {/* 02. Volume */}
            <div className="pt-10 border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
                <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE]">
                  02. {t("Volume de Produção Previsto", "Expected Production Volume")}
                </h3>
                <div className="flex items-center gap-2">
                  <label htmlFor="calc-volume-input" className="sr-only">
                    {t("Quantidade de unidades", "Unit quantity")}
                  </label>
                  <input
                    id="calc-volume-input"
                    type="number"
                    min={500}
                    max={2000000}
                    step={500}
                    value={inputs.volume}
                    onChange={(e) => handleVolumeInput(e.target.value)}
                    className="w-32 px-3 py-2 text-right font-mono font-semibold text-base tabular-nums bg-white dark:bg-[#17252C] border border-[#17252C]/20 dark:border-[#B9C1C3]/20 text-[#17252C] dark:text-[#F3F2EE] focus:border-[#B88A52] outline-none"
                  />
                  <span className="text-xs font-mono uppercase text-[#303E45]/70 dark:text-[#B9C1C3]/70">
                    {t("un.", "pcs")}
                  </span>
                </div>
              </div>

              <div className="mb-5">
                <input
                  id="calc-volume-slider"
                  type="range"
                  min={0}
                  max={1000}
                  value={volumeToSlider(inputs.volume)}
                  onChange={(e) =>
                    setInputs((prev) => ({
                      ...prev,
                      volume: sliderToVolume(Number(e.target.value)),
                    }))
                  }
                  className="w-full h-1.5 bg-[#17252C]/15 dark:bg-[#B9C1C3]/20 appearance-none cursor-pointer accent-[#B88A52]"
                  aria-label={t("Ajustar volume de produção", "Adjust production volume")}
                />
                <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#303E45]/60 dark:text-[#B9C1C3]/60 mt-2">
                  <span>{formatNumber(500, lang)}</span>
                  <span>{formatNumber(5000, lang)}</span>
                  <span>{formatNumber(50000, lang)}</span>
                  <span>{formatNumber(500000, lang)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {VOLUME_PRESETS.map((preset) => {
                  const active = inputs.volume === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, volume: preset }))}
                      className={`px-3 py-1.5 text-xs font-mono tabular-nums border transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? "bg-[#B88A52] text-white border-[#B88A52]"
                          : "bg-white dark:bg-[#17252C] text-[#303E45] dark:text-[#B9C1C3] border-[#17252C]/15 dark:border-[#B9C1C3]/20 hover:border-[#B88A52]"
                      }`}
                    >
                      {formatNumber(preset, lang)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 03. Cavities */}
            <div className="pt-10 border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
                <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE]">
                  03. {t("Número de Cavidades", "Mold Cavity Count")}
                </h3>
                {hasSuboptimalCavities && (
                  <button
                    id="calc-apply-optimal-cavities"
                    type="button"
                    onClick={() => handleCavityChange(result.optimalCavities)}
                    className="text-xs font-semibold text-[#966D3C] dark:text-[#C99B63] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    {lang === "en"
                      ? `Suggested for ${formatNumber(inputs.volume, lang)} pcs: ${result.optimalCavities} ${result.optimalCavities === 1 ? "cavity" : "cavities"}`
                      : `Sugestão para ${formatNumber(inputs.volume, lang)} un.: ${result.optimalCavities} ${result.optimalCavities === 1 ? "cavidade" : "cavidades"}`}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {CAVITY_OPTIONS.map((opt) => {
                  const active = inputs.cavityCount === opt.count;
                  const isRecommended = result.optimalCavities === opt.count;
                  return (
                    <button
                      key={opt.count}
                      id={`calc-cavity-${opt.count}`}
                      type="button"
                      onClick={() => handleCavityChange(opt.count)}
                      className={`p-4 border text-left transition-colors ${
                        active
                          ? "bg-[#17252C] text-[#F3F2EE] border-[#17252C] dark:bg-[#B88A52] dark:text-white dark:border-[#B88A52]"
                          : "bg-white dark:bg-[#17252C] text-[#17252C] dark:text-[#F3F2EE] border-[#17252C]/12 dark:border-[#B9C1C3]/15 hover:border-[#B88A52]"
                      }`}
                      aria-pressed={active}
                    >
                      <div className="font-mono text-2xl font-semibold tabular-nums leading-none mb-2">
                        {opt.count}×
                      </div>
                      <div
                        className={`text-xs font-semibold leading-tight ${
                          active ? "text-[#F3F2EE]" : "text-[#17252C] dark:text-[#F3F2EE]"
                        }`}
                      >
                        {lang === "en" ? opt.subtitleEn : opt.subtitle}
                      </div>
                      <div
                        className={`text-[11px] mt-1 tabular-nums ${
                          isRecommended
                            ? active
                              ? "text-[#F3F2EE] font-semibold underline underline-offset-2"
                              : "text-[#966D3C] dark:text-[#C99B63] font-semibold"
                            : active
                              ? "text-[#F3F2EE]/75"
                              : "text-[#303E45]/60 dark:text-[#B9C1C3]/60"
                        }`}
                      >
                        {isRecommended
                          ? t("Recomendado", "Recommended")
                          : lang === "en"
                            ? opt.idealForEn
                            : opt.idealFor}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 04. Complexity */}
            <div className="pt-10 border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15">
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE]">
                  04. {t("Complexidade da Peça", "Part Complexity")}
                </h3>
                <span className="text-xs font-mono tabular-nums text-[#303E45]/70 dark:text-[#B9C1C3]/70">
                  {t("Tolerância", "Tolerance")} {result.complexity.tolerance}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COMPLEXITY_LEVELS.map((level) => {
                  const active = inputs.complexityId === level.id;
                  return (
                    <button
                      key={level.id}
                      id={`calc-complexity-${level.id}`}
                      type="button"
                      onClick={() => handleComplexityChange(level.id)}
                      className={`p-5 border text-left transition-colors ${
                        active
                          ? "bg-[#17252C] text-[#F3F2EE] border-[#17252C] dark:bg-[#B88A52] dark:text-white dark:border-[#B88A52]"
                          : "bg-white dark:bg-[#17252C] text-[#17252C] dark:text-[#F3F2EE] border-[#17252C]/12 dark:border-[#B9C1C3]/15 hover:border-[#B88A52]"
                      }`}
                      aria-pressed={active}
                    >
                      <div className="flex items-baseline justify-between gap-3 mb-1.5">
                        <span className="font-bold text-base tracking-tight">
                          {lang === "en" ? level.labelEn : level.label}
                        </span>
                        <span
                          className={`text-[11px] font-mono tabular-nums whitespace-nowrap ${
                            active
                              ? "text-[#F3F2EE]/80"
                              : "text-[#303E45]/60 dark:text-[#B9C1C3]/60"
                          }`}
                        >
                          {level.tolerance}
                        </span>
                      </div>
                      <p
                        className={`text-sm font-medium mb-1 ${
                          active ? "text-[#F3F2EE]" : "text-[#17252C]/90 dark:text-[#F3F2EE]/90"
                        }`}
                      >
                        {lang === "en" ? level.shortDescEn : level.shortDesc}
                      </p>
                      <p
                        className={`text-xs leading-relaxed ${
                          active
                            ? "text-[#F3F2EE]/80"
                            : "text-[#303E45]/75 dark:text-[#B9C1C3]/75"
                        }`}
                      >
                        {lang === "en" ? level.detailsEn : level.details}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 05. Weight, Sector & Finishing */}
            <div className="pt-10 border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15">
              <div className="flex items-center gap-2 mb-5">
                <SlidersHorizontal size={16} className="text-[#B88A52]" />
                <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE]">
                  05. {t("Peso Estimado e Acabamento", "Part Weight & Surface Finish")}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-3">
                    <label
                      htmlFor="calc-weight-input"
                      className="text-xs font-semibold uppercase tracking-wider text-[#303E45] dark:text-[#B9C1C3]"
                    >
                      {t("Peso Unitário Estimado", "Estimated Unit Weight")}
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        id="calc-weight-input"
                        type="number"
                        min={1}
                        max={2500}
                        value={inputs.partWeightGrams}
                        onChange={(e) => handleWeightChange(Number(e.target.value) || 1)}
                        className="w-20 px-2.5 py-1.5 text-right font-mono font-semibold text-sm tabular-nums bg-white dark:bg-[#17252C] border border-[#17252C]/20 dark:border-[#B9C1C3]/20 text-[#17252C] dark:text-[#F3F2EE] focus:border-[#B88A52] outline-none"
                      />
                      <span className="text-xs font-mono text-[#303E45]/60 dark:text-[#B9C1C3]/60">
                        g
                      </span>
                    </div>
                  </div>
                  <input
                    id="calc-weight-slider"
                    type="range"
                    min={2}
                    max={500}
                    step={1}
                    value={Math.min(500, inputs.partWeightGrams)}
                    onChange={(e) => handleWeightChange(Number(e.target.value))}
                    className="w-full h-1.5 bg-[#17252C]/15 dark:bg-[#B9C1C3]/20 appearance-none cursor-pointer accent-[#B88A52]"
                    aria-label={t("Ajustar peso em gramas", "Adjust part weight in grams")}
                  />
                  <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#303E45]/60 dark:text-[#B9C1C3]/60 mt-2">
                    <span>2 g</span>
                    <span>100 g</span>
                    <span>250 g</span>
                    <span>500 g+</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="calc-sector-select"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#303E45] dark:text-[#B9C1C3] mb-3"
                  >
                    {t("Setor de Aplicação", "Target Industry")}
                  </label>
                  <select
                    id="calc-sector-select"
                    value={inputs.sector}
                    onChange={(e) => handleSectorChange(e.target.value as SectorId)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-[#17252C] border border-[#17252C]/20 dark:border-[#B9C1C3]/20 text-sm font-medium text-[#17252C] dark:text-[#F3F2EE] focus:border-[#B88A52] outline-none"
                  >
                    {SECTORS.map((sector) => (
                      <option key={sector} value={sector} className="dark:bg-[#17252C]">
                        {lang === "en" ? SECTOR_LABELS_EN[sector] : sector}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-8">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#303E45] dark:text-[#B9C1C3] mb-3">
                  {t("Acabamento de Superfície", "Surface Finishing")}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {FINISH_OPTIONS.map((fin) => {
                    const active = inputs.finishId === fin.id;
                    return (
                      <button
                        key={fin.id}
                        id={`calc-finish-${fin.id}`}
                        type="button"
                        onClick={() => handleFinishChange(fin.id)}
                        className={`p-3.5 border text-left transition-colors ${
                          active
                            ? "bg-[#B88A52] text-white border-[#B88A52]"
                            : "bg-white dark:bg-[#17252C] text-[#17252C] dark:text-[#F3F2EE] border-[#17252C]/12 dark:border-[#B9C1C3]/15 hover:border-[#B88A52]"
                        }`}
                        aria-pressed={active}
                      >
                        <div className="text-xs font-semibold leading-snug mb-1">
                          {lang === "en" ? fin.labelEn : fin.label}
                        </div>
                        <div
                          className={`text-[11px] leading-snug ${
                            active
                              ? "text-white/90"
                              : "text-[#303E45]/70 dark:text-[#B9C1C3]/70"
                          }`}
                        >
                          {lang === "en" ? fin.descriptionEn : fin.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white dark:bg-[#17252C] border border-[#17252C]/12 dark:border-[#B9C1C3]/15 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#17252C]/10 dark:border-[#B9C1C3]/15">
                <span className="micro-label text-[#966D3C] dark:text-[#C99B63]">
                  {t("Resumo da Estimativa", "Estimate Summary")}
                </span>
                <span className="text-xs font-mono tabular-nums text-[#303E45]/70 dark:text-[#B9C1C3]/70">
                  {result.material.code} · {result.cavityCount}× · {activeComplexityLabel}
                </span>
              </div>

              <div className="py-6 border-b border-[#17252C]/10 dark:border-[#B9C1C3]/15">
                <div className="text-xs font-medium text-[#303E45]/70 dark:text-[#B9C1C3]/70 mb-1">
                  {t("Preço unitário estimado (sem molde)", "Estimated unit price (ex. mold)")}
                </div>
                <motion.div
                  key={result.unitPriceExMold.toFixed(3)}
                  initial={{ opacity: 0.65, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16 }}
                  className="text-4xl sm:text-5xl font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE] tabular-nums"
                >
                  {formatEUR(result.unitPriceExMold, 3, lang)}
                  <span className="text-base font-medium text-[#303E45]/60 dark:text-[#B9C1C3]/60 ml-1.5">
                    / {t("un", "pc")}
                  </span>
                </motion.div>
                <div className="mt-2 text-xs text-[#303E45]/75 dark:text-[#B9C1C3]/75 tabular-nums">
                  {t("Com amortização do molde em", "With mold amortized across")}{" "}
                  {formatNumber(result.volume, lang)} {t("un.", "pcs")}:{" "}
                  <strong className="text-[#17252C] dark:text-[#F3F2EE] font-semibold">
                    {formatEUR(result.allInUnitPrice, 3, lang)} / {t("un", "pc")}
                  </strong>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-[#17252C]/10 dark:border-[#B9C1C3]/15">
                <div>
                  <div className="text-xs text-[#303E45]/70 dark:text-[#B9C1C3]/70 mb-1">
                    {t("Investimento em Molde", "Tooling Investment")}
                  </div>
                  <div className="text-xl font-bold text-[#17252C] dark:text-[#F3F2EE] tabular-nums">
                    {formatEUR(result.toolingCost, 0, lang)}
                  </div>
                  <div className="text-[11px] font-mono text-[#303E45]/60 dark:text-[#B9C1C3]/60 tabular-nums mt-0.5">
                    {formatEUR(result.toolingCostLow, 0, lang)} –{" "}
                    {formatEUR(result.toolingCostHigh, 0, lang)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#303E45]/70 dark:text-[#B9C1C3]/70 mb-1">
                    {t("Total Estimado", "Estimated Total")} ({formatNumber(result.volume, lang)})
                  </div>
                  <div className="text-xl font-bold text-[#966D3C] dark:text-[#C99B63] tabular-nums">
                    {formatEUR(result.totalEstimate, 0, lang)}
                  </div>
                  <div className="text-[11px] font-mono text-[#303E45]/60 dark:text-[#B9C1C3]/60 tabular-nums mt-0.5">
                    {formatEUR(result.totalLow, 0, lang)} – {formatEUR(result.totalHigh, 0, lang)}
                  </div>
                </div>
              </div>

              <div className="py-6 border-b border-[#17252C]/10 dark:border-[#B9C1C3]/15">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#303E45] dark:text-[#B9C1C3] mb-3">
                  {t("Estrutura de Custo", "Cost Breakdown")}
                </div>
                <div className="w-full h-2.5 flex overflow-hidden bg-[#17252C]/10 dark:bg-[#B9C1C3]/15 mb-4">
                  {result.costBreakdown.map((item, idx) => (
                    <div
                      key={item.key}
                      className={`${BREAKDOWN_COLORS[idx % BREAKDOWN_COLORS.length]} h-full transition-all duration-200`}
                      style={{ width: `${Math.max(1.5, item.percentage)}%` }}
                      title={`${lang === "en" ? item.labelEn : item.label}: ${item.percentage.toFixed(1)}%`}
                    />
                  ))}
                </div>
                <div className="space-y-2.5">
                  {result.costBreakdown.map((item, idx) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between text-xs gap-3"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`w-2.5 h-2.5 shrink-0 ${BREAKDOWN_COLORS[idx % BREAKDOWN_COLORS.length]}`}
                          aria-hidden="true"
                        />
                        <span className="text-[#303E45] dark:text-[#B9C1C3] truncate">
                          {lang === "en" ? item.labelEn : item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 font-mono tabular-nums">
                        <span className="text-[#303E45]/60 dark:text-[#B9C1C3]/60">
                          {item.percentage.toFixed(1)}%
                        </span>
                        <span className="font-semibold text-[#17252C] dark:text-[#F3F2EE] w-20 text-right">
                          {formatEUR(item.value, 0, lang)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 border-b border-[#17252C]/10 dark:border-[#B9C1C3]/15 text-xs">
                <div>
                  <div className="text-[#303E45]/65 dark:text-[#B9C1C3]/65 mb-0.5">
                    {t("Prazo Indicativo", "Indicative Lead Time")}
                  </div>
                  <div className="font-semibold text-sm text-[#17252C] dark:text-[#F3F2EE] tabular-nums">
                    {result.leadTimeWeeksMin}–{result.leadTimeWeeksMax}{" "}
                    {t("semanas", "weeks")}
                  </div>
                </div>
                <div>
                  <div className="text-[#303E45]/65 dark:text-[#B9C1C3]/65 mb-0.5">
                    {t("Prensa Recomendada", "Recommended Press")}
                  </div>
                  <div className="font-semibold text-sm text-[#17252C] dark:text-[#F3F2EE] tabular-nums">
                    {result.recommendedTonnage} {t("toneladas", "tonnes")}
                  </div>
                </div>
                <div>
                  <div className="text-[#303E45]/65 dark:text-[#B9C1C3]/65 mb-0.5">
                    {t("Ciclo / Série", "Cycle / Run")}
                  </div>
                  <div className="font-semibold text-sm text-[#17252C] dark:text-[#F3F2EE] tabular-nums">
                    {result.cycleTimeSeconds}s · ~{result.estimatedProductionDays}{" "}
                    {result.estimatedProductionDays === 1
                      ? t("dia", "day")
                      : t("dias", "days")}
                  </div>
                </div>
                <div>
                  <div className="text-[#303E45]/65 dark:text-[#B9C1C3]/65 mb-0.5">
                    {t("Aço de Molde Sugerido", "Suggested Mold Steel")}
                  </div>
                  <div className="font-semibold text-sm text-[#17252C] dark:text-[#F3F2EE]">
                    {lang === "en" ? result.steelGradeEn : result.steelGrade}
                  </div>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <button
                  id="calc-request-quote-btn"
                  type="button"
                  onClick={handleRequestOfficialQuote}
                  className="w-full bg-[#B88A52] hover:bg-[#9A7140] text-white py-4 px-6 font-semibold text-xs uppercase tracking-[0.12em] transition-colors flex items-center justify-center gap-2.5"
                >
                  {t("Solicitar Orçamento Oficial", "Request Official Quote")}
                  <ArrowRight size={15} />
                </button>
                <button
                  id="calc-copy-summary-btn"
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full border border-[#17252C]/20 dark:border-[#B9C1C3]/25 text-[#17252C] dark:text-[#F3F2EE] py-3 px-6 font-semibold text-xs uppercase tracking-wider hover:border-[#B88A52] transition-colors flex items-center justify-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-[#B88A52]" />
                      {t("Resumo Copiado", "Summary Copied")}
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      {t("Copiar Resumo Técnico", "Copy Technical Summary")}
                    </>
                  )}
                </button>
              </div>

              <p className="mt-5 text-[11px] leading-relaxed text-[#303E45]/65 dark:text-[#B9C1C3]/65">
                {t(
                  "Valores indicativos para pré-orçamentação industrial (sede em Braga, Portugal). O orçamento final depende da análise DFM do ficheiro 3D (STEP/IGES), tolerâncias GD&T e requisitos de certificação.",
                  "Indicative figures for industrial pre-quotation (Braga facility, Portugal). Final pricing depends on 3D CAD DFM review (STEP/IGES), GD&T tolerances, and finish validation."
                )}
              </p>
            </div>
          </aside>
        </div>

        {/* Economies of Scale Comparison Strip */}
        <div className="mt-16 pt-12 border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="micro-label text-[#966D3C] dark:text-[#C99B63] mb-2">
                {t("Economia de Escala", "Economies of Scale")}
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE]">
                {t("Comparação por Volume", "Volume Tier Comparison")} ({result.material.code} ·{" "}
                {result.cavityCount}{" "}
                {result.cavityCount === 1
                  ? t("cavidade", "cavity")
                  : t("cavidades", "cavities")}
                )
              </h3>
            </div>
            <p className="text-xs text-[#303E45]/65 dark:text-[#B9C1C3]/65">
              {t(
                "Clique num escalão para atualizar o volume selecionado.",
                "Select any tier to apply that production volume."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#17252C]/12 dark:border-[#B9C1C3]/15">
            {result.volumeTiers.map((tier) => {
              const isCurrent = inputs.volume === tier.volume;
              const barPct = Math.max(8, (tier.amortizedUnitPrice / maxAmortizedTier) * 100);
              return (
                <button
                  key={tier.volume}
                  type="button"
                  onClick={() => setInputs((prev) => ({ ...prev, volume: tier.volume }))}
                  className={`p-5 text-left border-r border-b border-[#17252C]/12 dark:border-[#B9C1C3]/15 transition-colors ${
                    isCurrent
                      ? "bg-[#17252C] text-[#F3F2EE] dark:bg-[#B88A52] dark:text-white"
                      : "bg-white dark:bg-[#17252C] text-[#17252C] dark:text-[#F3F2EE] hover:bg-[#EAE8E2] dark:hover:bg-[#1F2E36]"
                  }`}
                >
                  <div
                    className={`text-xs font-mono font-semibold tabular-nums mb-3 ${
                      isCurrent
                        ? "text-[#F3F2EE]"
                        : "text-[#303E45]/65 dark:text-[#B9C1C3]/65"
                    }`}
                  >
                    {formatNumber(tier.volume, lang)} {t("un.", "pcs")}
                  </div>
                  <div className="text-2xl font-bold tabular-nums tracking-tight mb-1">
                    {formatEUR(tier.amortizedUnitPrice, 3, lang)}
                  </div>
                  <div
                    className={`text-[11px] tabular-nums mb-4 ${
                      isCurrent
                        ? "text-[#F3F2EE]/80"
                        : "text-[#303E45]/65 dark:text-[#B9C1C3]/65"
                    }`}
                  >
                    {t("c/ molde", "incl. mold")} · {formatEUR(tier.unitPrice, 3, lang)}{" "}
                    {t("peça", "pc")}
                  </div>
                  <div
                    className={`w-full h-1.5 ${
                      isCurrent
                        ? "bg-white/25"
                        : "bg-[#17252C]/10 dark:bg-[#B9C1C3]/15"
                    }`}
                  >
                    <div
                      className={`h-full transition-all duration-200 ${
                        isCurrent ? "bg-white dark:bg-[#17252C]" : "bg-[#B88A52]"
                      }`}
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                  <div
                    className={`text-[11px] font-mono tabular-nums mt-3 ${
                      isCurrent
                        ? "text-[#F3F2EE]/85"
                        : "text-[#303E45]/60 dark:text-[#B9C1C3]/60"
                    }`}
                  >
                    Total: {formatEUR(tier.totalProject, 0, lang)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
