import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Copy,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";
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
  SectorId,
  VOLUME_PRESETS,
  buildQuoteSummaryText,
  calculateInjectionQuote,
  formatEUR,
  formatNumber,
} from "../utils/quoteCalculator";

const DEFAULT_INPUTS: QuoteInputs = {
  materialId: "abs",
  cavityCount: 2,
  volume: 25000,
  complexityId: "moderate",
  partWeightGrams: 35,
  finishId: "as_molded",
  sector: "Automóvel",
};

// Logarithmic slider mapping for smooth control from 500 to 500,000 units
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
  "bg-bfi-red",
  "bg-industrial-black dark:bg-white",
  "bg-neutral-500 dark:bg-neutral-400",
  "bg-neutral-300 dark:bg-neutral-600",
];

interface QuoteCalculatorProps {
  compactHeader?: boolean;
}

export default function QuoteCalculator({ compactHeader = false }: QuoteCalculatorProps) {
  const [inputs, setInputs] = useState<QuoteInputs>(DEFAULT_INPUTS);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => calculateInjectionQuote(inputs), [inputs]);

  const maxAmortizedTier = useMemo(
    () => Math.max(...result.volumeTiers.map((t) => t.amortizedUnitPrice)),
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
    const text = buildQuoteSummaryText(result, inputs.sector);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleRequestOfficialQuote = () => {
    const message = buildQuoteSummaryText(result, inputs.sector);
    const mappedSector =
      inputs.sector === "Automóvel" ||
      inputs.sector === "Médico" ||
      inputs.sector === "Eletrónica"
        ? inputs.sector
        : "Outros";

    window.dispatchEvent(
      new CustomEvent("openQuote", {
        detail: {
          enquiryType: "injection",
          sector: mappedSector,
          message,
        },
      })
    );
  };

  const hasSuboptimalCavities = result.optimalCavities !== inputs.cavityCount;

  return (
    <section
      id="quote-calculator"
      className="py-20 md:py-24 px-6 bg-[#F3F2EE] dark:bg-[#101A1F] border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15 transition-colors duration-200"
    >
      <div className="max-w-screen-2xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-industrial-black/10 dark:border-white/10">
          <div className="max-w-2xl">
            <div className="micro-label text-bfi-red mb-3">
              {compactHeader ? "Simulador Técnico" : "Estimativa Instantânea"}
            </div>
            <h2 className="display-medium text-industrial-black dark:text-white [text-wrap:balance]">
              Calculadora de Orçamento
            </h2>
            <p className="mt-4 text-base text-industrial-black/65 dark:text-white/65 leading-relaxed max-w-xl">
              Configure material, número de cavidades, volume de produção e complexidade da peça para obter uma estimativa indicativa de molde, preço unitário e prazo de entrega.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              id="calc-reset-btn"
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-industrial-black/15 dark:border-white/20 text-xs font-bold uppercase tracking-wider text-industrial-black dark:text-white hover:border-bfi-red hover:text-bfi-red dark:hover:border-bfi-red dark:hover:text-bfi-red transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw size={14} />
              Repor Valores
            </button>
          </div>
        </div>

        {/* Main 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left Column: Controls */}
          <div className="lg:col-span-7 space-y-12">
            {/* 01. Material */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <h3 className="text-lg font-extrabold uppercase tracking-tight text-industrial-black dark:text-white">
                  01. Material Termoplástico
                </h3>
                <span className="text-xs text-industrial-black/55 dark:text-white/55 tabular-nums whitespace-nowrap">
                  {result.material.code} · {formatEUR(result.material.pricePerKg, 2)}/kg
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
                      className={`text-left p-4 border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-bfi-red focus-visible:outline-offset-2 ${
                        active
                          ? "bg-industrial-black text-white border-industrial-black dark:bg-white dark:text-industrial-black dark:border-white"
                          : "bg-white dark:bg-[#14171D] text-industrial-black dark:text-white border-industrial-black/10 dark:border-white/10 hover:border-industrial-black/40 dark:hover:border-white/40"
                      }`}
                      aria-pressed={active}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-black text-sm tracking-tight">{mat.code}</span>
                        <span
                          className={`text-[11px] font-mono tabular-nums ${
                            active
                              ? "text-white/75 dark:text-industrial-black/75"
                              : "text-industrial-black/50 dark:text-white/50"
                          }`}
                        >
                          {formatEUR(mat.pricePerKg, 2)}
                        </span>
                      </div>
                      <div
                        className={`text-xs leading-snug line-clamp-1 ${
                          active
                            ? "text-white/80 dark:text-industrial-black/80"
                            : "text-industrial-black/60 dark:text-white/60"
                        }`}
                      >
                        {mat.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 text-xs text-industrial-black/60 dark:text-white/60 flex flex-wrap gap-x-3 gap-y-1">
                <span>Aplicações: {result.material.application}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Operação: {result.material.tempRange}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Densidade: {result.material.density} g/cm³</span>
              </div>
            </div>

            {/* 02. Volume Previsto */}
            <div className="pt-10 border-t border-industrial-black/10 dark:border-white/10">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
                <h3 className="text-lg font-extrabold uppercase tracking-tight text-industrial-black dark:text-white">
                  02. Volume de Produção Previsto
                </h3>
                <div className="flex items-center gap-2">
                  <label htmlFor="calc-volume-input" className="sr-only">
                    Quantidade de unidades
                  </label>
                  <input
                    id="calc-volume-input"
                    type="number"
                    min={500}
                    max={2000000}
                    step={500}
                    value={inputs.volume}
                    onChange={(e) => handleVolumeInput(e.target.value)}
                    className="w-32 px-3 py-2 text-right font-mono font-bold text-base tabular-nums bg-transparent border border-industrial-black/20 dark:border-white/20 text-industrial-black dark:text-white focus:border-bfi-red outline-none transition-colors"
                  />
                  <span className="text-xs font-bold uppercase tracking-wider text-industrial-black/55 dark:text-white/55">
                    un.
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
                  className="w-full h-1.5 bg-industrial-black/15 dark:bg-white/15 appearance-none cursor-pointer accent-bfi-red"
                  aria-label="Ajustar volume de produção"
                />
                <div className="flex justify-between text-[11px] font-mono tabular-nums text-industrial-black/45 dark:text-white/45 mt-2">
                  <span>500</span>
                  <span>5.000</span>
                  <span>50.000</span>
                  <span>500.000</span>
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
                          ? "bg-bfi-red text-white border-bfi-red"
                          : "bg-transparent text-industrial-black/75 dark:text-white/75 border-industrial-black/15 dark:border-white/15 hover:border-industrial-black dark:hover:border-white"
                      }`}
                    >
                      {formatNumber(preset)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 03. Cavidades do Molde */}
            <div className="pt-10 border-t border-industrial-black/10 dark:border-white/10">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
                <h3 className="text-lg font-extrabold uppercase tracking-tight text-industrial-black dark:text-white">
                  03. Número de Cavidades
                </h3>
                {hasSuboptimalCavities && (
                  <button
                    id="calc-apply-optimal-cavities"
                    type="button"
                    onClick={() => handleCavityChange(result.optimalCavities)}
                    className="text-xs font-bold text-bfi-red hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    Sugestão para {formatNumber(inputs.volume)} un.: {result.optimalCavities}{" "}
                    {result.optimalCavities === 1 ? "cavidade" : "cavidades"}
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
                      className={`p-4 border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-bfi-red focus-visible:outline-offset-2 ${
                        active
                          ? "bg-industrial-black text-white border-industrial-black dark:bg-white dark:text-industrial-black dark:border-white"
                          : "bg-white dark:bg-[#14171D] text-industrial-black dark:text-white border-industrial-black/10 dark:border-white/10 hover:border-industrial-black/40 dark:hover:border-white/40"
                      }`}
                      aria-pressed={active}
                    >
                      <div className="font-mono text-2xl font-black tabular-nums leading-none mb-2">
                        {opt.count}×
                      </div>
                      <div
                        className={`text-xs font-semibold leading-tight ${
                          active
                            ? "text-white/90 dark:text-industrial-black/90"
                            : "text-industrial-black/80 dark:text-white/80"
                        }`}
                      >
                        {opt.subtitle}
                      </div>
                      <div
                        className={`text-[11px] mt-1 tabular-nums ${
                          isRecommended
                            ? active
                              ? "text-bfi-red font-bold"
                              : "text-bfi-red font-semibold"
                            : active
                              ? "text-white/60 dark:text-industrial-black/60"
                              : "text-industrial-black/45 dark:text-white/45"
                        }`}
                      >
                        {isRecommended ? "Recomendado" : opt.idealFor}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 04. Complexidade */}
            <div className="pt-10 border-t border-industrial-black/10 dark:border-white/10">
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <h3 className="text-lg font-extrabold uppercase tracking-tight text-industrial-black dark:text-white">
                  04. Complexidade da Peça
                </h3>
                <span className="text-xs font-mono tabular-nums text-industrial-black/55 dark:text-white/55">
                  Tolerância {result.complexity.tolerance}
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
                      className={`p-5 border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-bfi-red focus-visible:outline-offset-2 ${
                        active
                          ? "bg-industrial-black text-white border-industrial-black dark:bg-white dark:text-industrial-black dark:border-white"
                          : "bg-white dark:bg-[#14171D] text-industrial-black dark:text-white border-industrial-black/10 dark:border-white/10 hover:border-industrial-black/40 dark:hover:border-white/40"
                      }`}
                      aria-pressed={active}
                    >
                      <div className="flex items-baseline justify-between gap-3 mb-1.5">
                        <span className="font-black text-base uppercase tracking-tight">
                          {level.label}
                        </span>
                        <span
                          className={`text-[11px] font-mono tabular-nums whitespace-nowrap ${
                            active
                              ? "text-white/75 dark:text-industrial-black/75"
                              : "text-industrial-black/50 dark:text-white/50"
                          }`}
                        >
                          {level.tolerance}
                        </span>
                      </div>
                      <p
                        className={`text-sm font-medium mb-1 ${
                          active
                            ? "text-white/90 dark:text-industrial-black/90"
                            : "text-industrial-black/80 dark:text-white/80"
                        }`}
                      >
                        {level.shortDesc}
                      </p>
                      <p
                        className={`text-xs leading-relaxed ${
                          active
                            ? "text-white/65 dark:text-industrial-black/65"
                            : "text-industrial-black/55 dark:text-white/55"
                        }`}
                      >
                        {level.details}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 05. Peso, Acabamento & Setor */}
            <div className="pt-10 border-t border-industrial-black/10 dark:border-white/10">
              <div className="flex items-center gap-2 mb-5">
                <SlidersHorizontal size={16} className="text-bfi-red" />
                <h3 className="text-lg font-extrabold uppercase tracking-tight text-industrial-black dark:text-white">
                  05. Peso Estimado e Acabamento
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Part Weight */}
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-3">
                    <label
                      htmlFor="calc-weight-input"
                      className="text-xs font-bold uppercase tracking-wider text-industrial-black/70 dark:text-white/70"
                    >
                      Peso Unitário Estimado
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        id="calc-weight-input"
                        type="number"
                        min={1}
                        max={2500}
                        value={inputs.partWeightGrams}
                        onChange={(e) => handleWeightChange(Number(e.target.value) || 1)}
                        className="w-20 px-2.5 py-1.5 text-right font-mono font-bold text-sm tabular-nums bg-transparent border border-industrial-black/20 dark:border-white/20 text-industrial-black dark:text-white focus:border-bfi-red outline-none"
                      />
                      <span className="text-xs font-mono text-industrial-black/55 dark:text-white/55">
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
                    className="w-full h-1.5 bg-industrial-black/15 dark:bg-white/15 appearance-none cursor-pointer accent-bfi-red"
                    aria-label="Ajustar peso unitário da peça em gramas"
                  />
                  <div className="flex justify-between text-[11px] font-mono tabular-nums text-industrial-black/45 dark:text-white/45 mt-2">
                    <span>2 g</span>
                    <span>100 g</span>
                    <span>250 g</span>
                    <span>500 g+</span>
                  </div>
                </div>

                {/* Sector */}
                <div>
                  <label
                    htmlFor="calc-sector-select"
                    className="block text-xs font-bold uppercase tracking-wider text-industrial-black/70 dark:text-white/70 mb-3"
                  >
                    Setor de Aplicação
                  </label>
                  <select
                    id="calc-sector-select"
                    value={inputs.sector}
                    onChange={(e) => handleSectorChange(e.target.value as SectorId)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-[#14171D] border border-industrial-black/20 dark:border-white/20 text-sm font-medium text-industrial-black dark:text-white focus:border-bfi-red outline-none transition-colors"
                  >
                    {SECTORS.map((sector) => (
                      <option key={sector} value={sector} className="dark:bg-[#14171D]">
                        {sector}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Surface Finishing */}
              <div className="mt-8">
                <div className="text-xs font-bold uppercase tracking-wider text-industrial-black/70 dark:text-white/70 mb-3">
                  Acabamento de Superfície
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
                            ? "bg-bfi-red text-white border-bfi-red"
                            : "bg-white dark:bg-[#14171D] text-industrial-black dark:text-white border-industrial-black/10 dark:border-white/10 hover:border-industrial-black/40 dark:hover:border-white/40"
                        }`}
                        aria-pressed={active}
                      >
                        <div className="text-xs font-bold leading-snug mb-1">{fin.label}</div>
                        <div
                          className={`text-[11px] leading-snug ${
                            active
                              ? "text-white/85"
                              : "text-industrial-black/55 dark:text-white/55"
                          }`}
                        >
                          {fin.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Estimate Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white dark:bg-[#17252C] border border-[#17252C]/12 dark:border-[#B9C1C3]/15 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#17252C]/10 dark:border-[#B9C1C3]/15">
                <span className="micro-label text-[#B88A52]">Resumo da Estimativa</span>
                <span className="text-xs font-mono tabular-nums text-[#303E45]/70 dark:text-[#B9C1C3]/70">
                  {result.material.code} · {result.cavityCount}× · {result.complexity.label}
                </span>
              </div>

              {/* Headline KPI: Unit Price & Total */}
              <div className="py-6 border-b border-industrial-black/10 dark:border-white/10">
                <div className="text-xs font-medium text-industrial-black/60 dark:text-white/60 mb-1">
                  Preço unitário estimado (sem molde)
                </div>
                <motion.div
                  key={result.unitPriceExMold.toFixed(3)}
                  initial={{ opacity: 0.6, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16 }}
                  className="text-4xl sm:text-5xl font-black tracking-tight text-industrial-black dark:text-white tabular-nums"
                >
                  {formatEUR(result.unitPriceExMold, 3)}
                  <span className="text-base font-semibold text-industrial-black/50 dark:text-white/50 ml-1.5">
                    / un
                  </span>
                </motion.div>
                <div className="mt-2 text-xs text-industrial-black/60 dark:text-white/60 tabular-nums">
                  Com amortização do molde em {formatNumber(result.volume)} un.:{" "}
                  <strong className="text-industrial-black dark:text-white font-bold">
                    {formatEUR(result.allInUnitPrice, 3)} / un
                  </strong>
                </div>
              </div>

              {/* Tooling & Project Totals */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-industrial-black/10 dark:border-white/10">
                <div>
                  <div className="text-xs text-industrial-black/60 dark:text-white/60 mb-1">
                    Investimento em Molde
                  </div>
                  <div className="text-xl font-black text-industrial-black dark:text-white tabular-nums">
                    {formatEUR(result.toolingCost)}
                  </div>
                  <div className="text-[11px] font-mono text-industrial-black/50 dark:text-white/50 tabular-nums mt-0.5">
                    Faixa: {formatEUR(result.toolingCostLow)} – {formatEUR(result.toolingCostHigh)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-industrial-black/60 dark:text-white/60 mb-1">
                    Total Estimado ({formatNumber(result.volume)} un.)
                  </div>
                  <div className="text-xl font-black text-bfi-red tabular-nums">
                    {formatEUR(result.totalEstimate)}
                  </div>
                  <div className="text-[11px] font-mono text-industrial-black/50 dark:text-white/50 tabular-nums mt-0.5">
                    Faixa: {formatEUR(result.totalLow)} – {formatEUR(result.totalHigh)}
                  </div>
                </div>
              </div>

              {/* Cost Breakdown Stacked Bar + Legend */}
              <div className="py-6 border-b border-industrial-black/10 dark:border-white/10">
                <div className="text-xs font-bold uppercase tracking-wider text-industrial-black/70 dark:text-white/70 mb-3">
                  Estrutura de Custo do Projeto
                </div>
                <div className="w-full h-3 flex overflow-hidden bg-industrial-black/10 dark:bg-white/10 mb-4">
                  {result.costBreakdown.map((item, idx) => (
                    <div
                      key={item.label}
                      className={`${BREAKDOWN_COLORS[idx % BREAKDOWN_COLORS.length]} h-full transition-all duration-200`}
                      style={{ width: `${Math.max(1.5, item.percentage)}%` }}
                      title={`${item.label}: ${item.percentage.toFixed(1)}%`}
                    />
                  ))}
                </div>
                <div className="space-y-2.5">
                  {result.costBreakdown.map((item, idx) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between text-xs gap-3"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`w-2.5 h-2.5 shrink-0 ${BREAKDOWN_COLORS[idx % BREAKDOWN_COLORS.length]}`}
                          aria-hidden="true"
                        />
                        <span className="text-industrial-black/80 dark:text-white/80 truncate">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 font-mono tabular-nums">
                        <span className="text-industrial-black/50 dark:text-white/50">
                          {item.percentage.toFixed(1)}%
                        </span>
                        <span className="font-bold text-industrial-black dark:text-white w-20 text-right">
                          {formatEUR(item.value)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Parameters */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 border-b border-industrial-black/10 dark:border-white/10 text-xs">
                <div>
                  <div className="text-industrial-black/55 dark:text-white/55 mb-0.5">
                    Prazo Indicativo
                  </div>
                  <div className="font-bold text-sm text-industrial-black dark:text-white tabular-nums">
                    {result.leadTimeWeeksMin}–{result.leadTimeWeeksMax} semanas
                  </div>
                </div>
                <div>
                  <div className="text-industrial-black/55 dark:text-white/55 mb-0.5">
                    Prensa Recomendada
                  </div>
                  <div className="font-bold text-sm text-industrial-black dark:text-white tabular-nums">
                    {result.recommendedTonnage} toneladas
                  </div>
                </div>
                <div>
                  <div className="text-industrial-black/55 dark:text-white/55 mb-0.5">
                    Tempo de Ciclo / Série
                  </div>
                  <div className="font-bold text-sm text-industrial-black dark:text-white tabular-nums">
                    {result.cycleTimeSeconds}s · ~{result.estimatedProductionDays}{" "}
                    {result.estimatedProductionDays === 1 ? "dia" : "dias"}
                  </div>
                </div>
                <div>
                  <div className="text-industrial-black/55 dark:text-white/55 mb-0.5">
                    Aço de Molde Sugerido
                  </div>
                  <div className="font-bold text-sm text-industrial-black dark:text-white">
                    {result.steelGrade}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-6 space-y-3">
                <button
                  id="calc-request-quote-btn"
                  type="button"
                  onClick={handleRequestOfficialQuote}
                  className="w-full bg-bfi-red text-white py-4 px-6 font-black text-xs uppercase tracking-widest hover:bg-industrial-black dark:hover:bg-white dark:hover:text-industrial-black transition-colors flex items-center justify-center gap-2.5"
                >
                  Solicitar Orçamento Oficial
                  <ArrowRight size={16} />
                </button>
                <button
                  id="calc-copy-summary-btn"
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full border border-industrial-black/20 dark:border-white/20 text-industrial-black dark:text-white py-3 px-6 font-bold text-xs uppercase tracking-wider hover:border-industrial-black dark:hover:border-white transition-colors flex items-center justify-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-bfi-red" />
                      Resumo Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      Copiar Resumo Técnico
                    </>
                  )}
                </button>
              </div>

              <p className="mt-5 text-[11px] leading-relaxed text-industrial-black/50 dark:text-white/50">
                Valores indicativos para pré-orçamentação industrial (sede em Braga, Portugal). O orçamento final depende da análise DFM do ficheiro 3D (STEP/IGES), tolerâncias GD&T e requisitos de certificação.
              </p>
            </div>
          </aside>
        </div>

        {/* Full-Width Economies of Scale Comparison Strip */}
        <div className="mt-16 pt-12 border-t border-industrial-black/10 dark:border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="micro-label text-bfi-red mb-2">Economia de Escala</div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-industrial-black dark:text-white">
                Comparação por Volume ({result.material.code} · {result.cavityCount}{" "}
                {result.cavityCount === 1 ? "cavidade" : "cavidades"})
              </h3>
            </div>
            <p className="text-xs text-industrial-black/55 dark:text-white/55">
              Clique num escalão para atualizar o volume selecionado.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-industrial-black/10 dark:border-white/10">
            {result.volumeTiers.map((tier) => {
              const isCurrent = inputs.volume === tier.volume;
              const barPct = Math.max(8, (tier.amortizedUnitPrice / maxAmortizedTier) * 100);
              return (
                <button
                  key={tier.volume}
                  type="button"
                  onClick={() => setInputs((prev) => ({ ...prev, volume: tier.volume }))}
                  className={`p-5 text-left border-r border-b border-industrial-black/10 dark:border-white/10 transition-colors ${
                    isCurrent
                      ? "bg-industrial-black text-white dark:bg-white dark:text-industrial-black"
                      : "bg-white dark:bg-[#0D0F12] text-industrial-black dark:text-white hover:bg-industrial-gray dark:hover:bg-[#1B1F27]"
                  }`}
                >
                  <div
                    className={`text-xs font-mono font-bold tabular-nums mb-3 ${
                      isCurrent
                        ? "text-bfi-red"
                        : "text-industrial-black/55 dark:text-white/55"
                    }`}
                  >
                    {formatNumber(tier.volume)} un.
                  </div>
                  <div className="text-2xl font-black tabular-nums tracking-tight mb-1">
                    {formatEUR(tier.amortizedUnitPrice, 3)}
                  </div>
                  <div
                    className={`text-[11px] tabular-nums mb-4 ${
                      isCurrent
                        ? "text-white/70 dark:text-industrial-black/70"
                        : "text-industrial-black/55 dark:text-white/55"
                    }`}
                  >
                    c/ molde · {formatEUR(tier.unitPrice, 3)} peça
                  </div>
                  <div
                    className={`w-full h-1.5 ${
                      isCurrent
                        ? "bg-white/20 dark:bg-industrial-black/20"
                        : "bg-industrial-black/10 dark:bg-white/10"
                    }`}
                  >
                    <div
                      className="h-full bg-bfi-red transition-all duration-200"
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                  <div
                    className={`text-[11px] font-mono tabular-nums mt-3 ${
                      isCurrent
                        ? "text-white/75 dark:text-industrial-black/75"
                        : "text-industrial-black/50 dark:text-white/50"
                    }`}
                  >
                    Total: {formatEUR(tier.totalProject)}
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
