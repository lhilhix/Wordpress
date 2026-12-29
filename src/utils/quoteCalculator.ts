export type MaterialId =
  | "pp"
  | "abs"
  | "pom"
  | "pc"
  | "pa66_gf30"
  | "pbt"
  | "tpe"
  | "pps";

export type ComplexityId = "simple" | "moderate" | "complex" | "precision";

export type CavityCount = 1 | 2 | 4 | 8 | 16;

export type FinishId =
  | "as_molded"
  | "textured"
  | "soft_touch"
  | "vacuum_metallization"
  | "chrome_plating";

export type SectorId =
  | "Automóvel"
  | "Médico"
  | "Eletrónica"
  | "Industrial"
  | "Bens de Consumo";

export interface MaterialSpec {
  id: MaterialId;
  code: string;
  name: string;
  nameEn: string;
  pricePerKg: number; // EUR / kg
  density: number; // g / cm³
  cycleFactor: number;
  moldWearFactor: number;
  tempRange: string;
  application: string;
  applicationEn: string;
}

export interface ComplexitySpec {
  id: ComplexityId;
  label: string;
  labelEn: string;
  shortDesc: string;
  shortDescEn: string;
  details: string;
  detailsEn: string;
  moldCostMultiplier: number;
  cycleMultiplier: number;
  leadTimeWeeksBase: number;
  tolerance: string;
}

export interface FinishSpec {
  id: FinishId;
  label: string;
  labelEn: string;
  unitCostAdder: number; // EUR / unit base (scaled by weight)
  moldAdder: number; // EUR fixed tooling impact
  extraLeadWeeks: number;
  description: string;
  descriptionEn: string;
}

export interface QuoteInputs {
  materialId: MaterialId;
  cavityCount: CavityCount;
  volume: number;
  complexityId: ComplexityId;
  partWeightGrams: number;
  finishId: FinishId;
  sector: SectorId;
}

export interface VolumeTierEstimate {
  volume: number;
  unitPrice: number;
  amortizedUnitPrice: number;
  totalProject: number;
}

export interface QuoteResult {
  material: MaterialSpec;
  complexity: ComplexitySpec;
  finish: FinishSpec;
  cavityCount: CavityCount;
  volume: number;
  partWeightGrams: number;
  toolingCost: number;
  toolingCostLow: number;
  toolingCostHigh: number;
  materialUnitCost: number;
  moldingUnitCost: number;
  finishingUnitCost: number;
  setupUnitCost: number;
  unitPriceExMold: number;
  amortizedMoldPerUnit: number;
  allInUnitPrice: number;
  productionSubtotal: number;
  totalEstimate: number;
  totalLow: number;
  totalHigh: number;
  cycleTimeSeconds: number;
  estimatedProductionDays: number;
  leadTimeWeeksMin: number;
  leadTimeWeeksMax: number;
  recommendedTonnage: number;
  steelGrade: string;
  steelGradeEn: string;
  optimalCavities: CavityCount;
  costBreakdown: {
    key: "tooling" | "material" | "molding" | "finishing";
    label: string;
    labelEn: string;
    value: number;
    percentage: number;
  }[];
  volumeTiers: VolumeTierEstimate[];
}

export const MATERIALS: MaterialSpec[] = [
  {
    id: "pp",
    code: "PP",
    name: "Polipropileno",
    nameEn: "Polypropylene",
    pricePerKg: 2.15,
    density: 0.91,
    cycleFactor: 0.92,
    moldWearFactor: 1.0,
    tempRange: "-10°C a 100°C",
    application: "Embalagens, bens de consumo, tampas e vedantes",
    applicationEn: "Packaging, consumer goods, caps and seals",
  },
  {
    id: "abs",
    code: "ABS",
    name: "Acrilonitrila Butadieno Estireno",
    nameEn: "Acrylonitrile Butadiene Styrene",
    pricePerKg: 3.1,
    density: 1.05,
    cycleFactor: 1.0,
    moldWearFactor: 1.05,
    tempRange: "-20°C a 85°C",
    application: "Mobiliário, sanitários, interiores automóveis e cromagem",
    applicationEn: "Furniture, sanitary ware, automotive trims and plating",
  },
  {
    id: "pom",
    code: "POM",
    name: "Polioximetileno (Acetal)",
    nameEn: "Polyoxymethylene (Acetal)",
    pricePerKg: 4.35,
    density: 1.41,
    cycleFactor: 1.08,
    moldWearFactor: 1.1,
    tempRange: "-40°C a 120°C",
    application: "Engrenagens, rolamentos, mecanismos de baixo atrito",
    applicationEn: "Gears, bearings, low-friction mechanisms",
  },
  {
    id: "pc",
    code: "PC",
    name: "Policarbonato",
    nameEn: "Polycarbonate",
    pricePerKg: 4.9,
    density: 1.2,
    cycleFactor: 1.15,
    moldWearFactor: 1.14,
    tempRange: "-40°C a 135°C",
    application: "Dispositivos técnicos, ótica e caixas transparentes",
    applicationEn: "Technical devices, optics and clear housings",
  },
  {
    id: "pa66_gf30",
    code: "PA66 GF30",
    name: "Poliamida 66 (30% Fibra de Vidro)",
    nameEn: "Polyamide 66 (30% Glass Filled)",
    pricePerKg: 5.4,
    density: 1.36,
    cycleFactor: 1.18,
    moldWearFactor: 1.28,
    tempRange: "-40°C a 150°C",
    application: "Conectores industriais, peças estruturais e térmicas",
    applicationEn: "Industrial connectors, structural and thermal parts",
  },
  {
    id: "pbt",
    code: "PBT",
    name: "Polibutileno Tereftalato",
    nameEn: "Polybutylene Terephthalate",
    pricePerKg: 4.6,
    density: 1.31,
    cycleFactor: 1.1,
    moldWearFactor: 1.16,
    tempRange: "-40°C a 140°C",
    application: "Conectores elétricos, componentes sob capô e refletores",
    applicationEn: "Electrical connectors, under-hood parts and reflectors",
  },
  {
    id: "tpe",
    code: "TPE",
    name: "Elastómero Termoplástico",
    nameEn: "Thermoplastic Elastomer",
    pricePerKg: 4.8,
    density: 1.12,
    cycleFactor: 1.22,
    moldWearFactor: 1.06,
    tempRange: "-30°C a 90°C",
    application: "Pegas ergonómicas, vedantes e sobremoldagem",
    applicationEn: "Ergonomic grips, gaskets and overmolding",
  },
  {
    id: "pps",
    code: "PPS GF40",
    name: "Sulfeto de Polifenileno",
    nameEn: "Polyphenylene Sulfide",
    pricePerKg: 14.5,
    density: 1.65,
    cycleFactor: 1.35,
    moldWearFactor: 1.38,
    tempRange: "-40°C a 220°C",
    application: "Válvulas hidráulicas, química e alta temperatura",
    applicationEn: "Hydraulic valves, chemical and high-temperature parts",
  },
];

export const CAVITY_OPTIONS: {
  count: CavityCount;
  label: string;
  labelEn: string;
  subtitle: string;
  subtitleEn: string;
  idealFor: string;
  idealForEn: string;
}[] = [
  {
    count: 1,
    label: "1 Cavidade",
    labelEn: "1 Cavity",
    subtitle: "Protótipo / baixa série",
    subtitleEn: "Prototype / low volume",
    idealFor: "Até 10.000 un.",
    idealForEn: "Up to 10,000 pcs",
  },
  {
    count: 2,
    label: "2 Cavidades",
    labelEn: "2 Cavities",
    subtitle: "Série intermédia",
    subtitleEn: "Mid-range run",
    idealFor: "10.000 – 35.000 un.",
    idealForEn: "10,000 – 35,000 pcs",
  },
  {
    count: 4,
    label: "4 Cavidades",
    labelEn: "4 Cavities",
    subtitle: "Produção média-alta",
    subtitleEn: "Medium-high output",
    idealFor: "35.000 – 120.000 un.",
    idealForEn: "35,000 – 120,000 pcs",
  },
  {
    count: 8,
    label: "8 Cavidades",
    labelEn: "8 Cavities",
    subtitle: "Alta cadência",
    subtitleEn: "High throughput",
    idealFor: "120.000 – 400.000 un.",
    idealForEn: "120,000 – 400,000 pcs",
  },
  {
    count: 16,
    label: "16 Cavidades",
    labelEn: "16 Cavities",
    subtitle: "Produção em massa",
    subtitleEn: "Mass production",
    idealFor: "Mais de 400.000 un.",
    idealForEn: "Over 400,000 pcs",
  },
];

export const COMPLEXITY_LEVELS: ComplexitySpec[] = [
  {
    id: "simple",
    label: "Simples",
    labelEn: "Simple",
    shortDesc: "Geometria aberta, extração direta",
    shortDescEn: "Open geometry, straight pull",
    details: "Sem deslizadores (sliders), espessura uniforme e linha de partição plana.",
    detailsEn: "No side actions/sliders, uniform walls and flat parting line.",
    moldCostMultiplier: 1.0,
    cycleMultiplier: 1.0,
    leadTimeWeeksBase: 4,
    tolerance: "±0.15 mm",
  },
  {
    id: "moderate",
    label: "Moderada",
    labelEn: "Moderate",
    shortDesc: "Nervuras, furos laterais ou encaixes",
    shortDescEn: "Ribs, side holes or snap-fits",
    details: "Requer 1–2 movimentos laterais (sliders) ou elevadores e acabamento cuidado.",
    detailsEn: "Requires 1–2 sliders or lifters and controlled cosmetic finish.",
    moldCostMultiplier: 1.45,
    cycleMultiplier: 1.18,
    leadTimeWeeksBase: 6,
    tolerance: "±0.08 mm",
  },
  {
    id: "complex",
    label: "Complexa",
    labelEn: "Complex",
    shortDesc: "Múltiplos cortes negativos e roscas",
    shortDescEn: "Multiple undercuts and threads",
    details: "Geometria multi-eixo, câmara quente e vários núcleos móveis sincronizados.",
    detailsEn: "Multi-axis geometry, hot runner and synchronized moving cores.",
    moldCostMultiplier: 2.1,
    cycleMultiplier: 1.38,
    leadTimeWeeksBase: 8,
    tolerance: "±0.04 mm",
  },
  {
    id: "precision",
    label: "Alta Precisão",
    labelEn: "High Precision",
    shortDesc: "Micro-tolerâncias e controlo CMM",
    shortDescEn: "Tight tolerances & CMM inspection",
    details: "Acabamento ótico ou aplicação industrial crítica com validação dimensional dedicada.",
    detailsEn: "Optical or critical industrial application with dedicated dimensional validation.",
    moldCostMultiplier: 2.75,
    cycleMultiplier: 1.55,
    leadTimeWeeksBase: 10,
    tolerance: "±0.01 mm",
  },
];

export const FINISH_OPTIONS: FinishSpec[] = [
  {
    id: "as_molded",
    label: "Natural de Molde (SPI B-3)",
    labelEn: "As-Molded (SPI B-3)",
    unitCostAdder: 0,
    moldAdder: 0,
    extraLeadWeeks: 0,
    description: "Saída direta da injetora com acabamento técnico uniforme.",
    descriptionEn: "Direct out-of-mold finish with uniform technical surface.",
  },
  {
    id: "textured",
    label: "Texturado / Fosco (VDI)",
    labelEn: "Textured / Matte (VDI)",
    unitCostAdder: 0.015,
    moldAdder: 950,
    extraLeadWeeks: 1,
    description: "Gravação química ou laser para toque mate e ocultação de riscos.",
    descriptionEn: "Chemical or laser etching for matte touch and scratch masking.",
  },
  {
    id: "soft_touch",
    label: "Pintura Soft-Touch",
    labelEn: "Soft-Touch Coating",
    unitCostAdder: 0.19,
    moldAdder: 350,
    extraLeadWeeks: 1,
    description: "Revestimento aveludado tátil de elevada resistência UV.",
    descriptionEn: "Tactile matte coating with solid UV resistance.",
  },
  {
    id: "vacuum_metallization",
    label: "Metalização a Vácuo",
    labelEn: "Vacuum Metallization",
    unitCostAdder: 0.34,
    moldAdder: 600,
    extraLeadWeeks: 2,
    description: "Deposição metálica em câmara de vácuo (processo validado por projeto).",
    descriptionEn: "Vacuum chamber metallic deposition (exact stack confirmed per project).",
  },
  {
    id: "chrome_plating",
    label: "Galvanoplastia (Cromagem)",
    labelEn: "Galvanoplasty (Chrome Plating)",
    unitCostAdder: 0.58,
    moldAdder: 800,
    extraLeadWeeks: 2,
    description: "Acabamento galvânico resistente à corrosão e humidade (ABS / PC-ABS).",
    descriptionEn: "Electroplated finish resistant to corrosion and moisture (ABS / PC-ABS).",
  },
];

export const VOLUME_PRESETS = [1000, 5000, 10000, 25000, 50000, 100000, 250000, 500000];

export const SECTORS: SectorId[] = [
  "Automóvel",
  "Médico",
  "Eletrónica",
  "Industrial",
  "Bens de Consumo",
];

export const SECTOR_LABELS_EN: Record<SectorId, string> = {
  Automóvel: "Automotive",
  Médico: "Medical",
  Eletrónica: "Electronics",
  Industrial: "Industrial",
  "Bens de Consumo": "Consumer Goods / Furniture",
};

const CAVITY_MOLD_MULTIPLIER: Record<CavityCount, number> = {
  1: 1.0,
  2: 1.48,
  4: 2.25,
  8: 3.45,
  16: 5.2,
};

// Machine hourly rate (EUR / hr) mapped to Braga press range (50t – 1000t)
function estimatePressTonnage(
  partWeightGrams: number,
  cavityCount: CavityCount,
  complexityId: ComplexityId,
  density: number
): number {
  const partVolumeCm3 = partWeightGrams / density;
  const projectedAreaPerPartCm2 = Math.max(4, Math.pow(partVolumeCm3, 0.67) * 2.6);
  const totalAreaCm2 = projectedAreaPerPartCm2 * cavityCount;
  const clampFactor = complexityId === "precision" ? 0.55 : complexityId === "complex" ? 0.48 : 0.4;
  const rawTonnage = totalAreaCm2 * clampFactor * 1.15;

  const standardPresses = [50, 80, 110, 150, 220, 320, 450, 650, 800, 1000];
  return standardPresses.find((t) => t >= rawTonnage) ?? 1000;
}

function getHourlyMachineRate(tonnage: number): number {
  if (tonnage <= 80) return 38;
  if (tonnage <= 150) return 46;
  if (tonnage <= 220) return 56;
  if (tonnage <= 320) return 68;
  if (tonnage <= 450) return 82;
  if (tonnage <= 650) return 98;
  return 118;
}

export function getOptimalCavities(volume: number): CavityCount {
  if (volume <= 10000) return 1;
  if (volume <= 35000) return 2;
  if (volume <= 120000) return 4;
  if (volume <= 400000) return 8;
  return 16;
}

function getSteelGrades(
  volume: number,
  complexityId: ComplexityId,
  wearFactor: number
): { pt: string; en: string } {
  if (volume <= 15000 && complexityId === "simple" && wearFactor <= 1.1) {
    return { pt: "Alumínio 7075 / Aço P20", en: "Aluminum 7075 / P20 Steel" };
  }
  if (volume <= 100000 && wearFactor <= 1.2) {
    return { pt: "Aço Pré-Temperado P20 / 1.2311", en: "Pre-hardened P20 / 1.2311" };
  }
  if (volume <= 350000 || wearFactor > 1.2) {
    return { pt: "Aço Temperado H13 / 1.2344", en: "Hardened H13 / 1.2344" };
  }
  return { pt: "Aço Ferramenta S136 / Stavax", en: "Tool Steel S136 / Stavax" };
}

function computeUnitMetrics(
  material: MaterialSpec,
  complexity: ComplexitySpec,
  finish: FinishSpec,
  cavityCount: CavityCount,
  volume: number,
  partWeightGrams: number,
  tonnage: number
) {
  const baseCycleSeconds =
    (12 + Math.pow(Math.max(1, partWeightGrams), 0.42) * 3.1) *
    material.cycleFactor *
    complexity.cycleMultiplier;

  const cavityCycleOverhead = 1 + Math.log2(cavityCount) * 0.045;
  const cycleTimeSeconds = Math.round(baseCycleSeconds * cavityCycleOverhead * 10) / 10;

  const scrapMultiplier = 1.07 + 0.05 / Math.sqrt(cavityCount);
  const materialUnitCost =
    (partWeightGrams / 1000) * material.pricePerKg * scrapMultiplier;

  const hourlyRate = getHourlyMachineRate(tonnage);
  const shotsPerHour = 3600 / cycleTimeSeconds;
  const partsPerHour = shotsPerHour * cavityCount;
  const moldingUnitCost = hourlyRate / partsPerHour;

  const qaAdder =
    complexity.id === "precision"
      ? 0.045
      : complexity.id === "complex"
        ? 0.025
        : 0.012;

  const weightFinishFactor = Math.min(2.6, Math.max(0.75, partWeightGrams / 45));
  const finishingUnitCost =
    finish.id === "as_molded" ? 0 : finish.unitCostAdder * weightFinishFactor;

  const setupFixedCost = 180 + tonnage * 0.85 + cavityCount * 24;
  const setupUnitCost = setupFixedCost / Math.max(1, volume);

  const rawUnitPrice =
    materialUnitCost + moldingUnitCost + finishingUnitCost + qaAdder + setupUnitCost;

  const volumeDiscount =
    volume >= 500000
      ? 0.83
      : volume >= 250000
        ? 0.87
        : volume >= 100000
          ? 0.91
          : volume >= 50000
            ? 0.94
            : volume >= 25000
              ? 0.97
              : 1.0;

  return {
    cycleTimeSeconds,
    partsPerHour,
    materialUnitCost: materialUnitCost * volumeDiscount,
    moldingUnitCost: (moldingUnitCost + qaAdder) * volumeDiscount,
    finishingUnitCost: finishingUnitCost * volumeDiscount,
    setupUnitCost: setupUnitCost * volumeDiscount,
    unitPriceExMold: rawUnitPrice * volumeDiscount,
  };
}

export function calculateInjectionQuote(inputs: QuoteInputs): QuoteResult {
  const material = MATERIALS.find((m) => m.id === inputs.materialId) ?? MATERIALS[0];
  const complexity =
    COMPLEXITY_LEVELS.find((c) => c.id === inputs.complexityId) ?? COMPLEXITY_LEVELS[1];
  const finish = FINISH_OPTIONS.find((f) => f.id === inputs.finishId) ?? FINISH_OPTIONS[0];
  const safeVolume = Math.max(500, Math.min(2000000, Math.round(inputs.volume || 500)));
  const safeWeight = Math.max(1, Math.min(2500, inputs.partWeightGrams || 25));

  const tonnage = estimatePressTonnage(
    safeWeight,
    inputs.cavityCount,
    inputs.complexityId,
    material.density
  );

  const weightMoldFactor = 1 + Math.min(1.9, Math.pow(safeWeight / 40, 0.55) * 0.48);
  const baseSingleCavityMold = 4800 * weightMoldFactor;
  const wearAdjusted = 1 + (material.moldWearFactor - 1) * 0.55;
  const toolingCost =
    Math.round(
      (baseSingleCavityMold *
        complexity.moldCostMultiplier *
        CAVITY_MOLD_MULTIPLIER[inputs.cavityCount] *
        wearAdjusted +
        finish.moldAdder) /
        50
    ) * 50;

  const unitMetrics = computeUnitMetrics(
    material,
    complexity,
    finish,
    inputs.cavityCount,
    safeVolume,
    safeWeight,
    tonnage
  );

  const amortizedMoldPerUnit = toolingCost / safeVolume;
  const allInUnitPrice = unitMetrics.unitPriceExMold + amortizedMoldPerUnit;
  const productionSubtotal = unitMetrics.unitPriceExMold * safeVolume;
  const totalEstimate = toolingCost + productionSubtotal;

  const effectiveHours = safeVolume / unitMetrics.partsPerHour;
  const estimatedProductionDays = Math.max(1, Math.ceil(effectiveHours / 16));

  const leadTimeWeeksMin =
    complexity.leadTimeWeeksBase +
    (inputs.cavityCount >= 8 ? 2 : inputs.cavityCount >= 4 ? 1 : 0) +
    finish.extraLeadWeeks;
  const leadTimeWeeksMax = leadTimeWeeksMin + 2;

  const matTotal = unitMetrics.materialUnitCost * safeVolume;
  const moldRunTotal = (unitMetrics.moldingUnitCost + unitMetrics.setupUnitCost) * safeVolume;
  const finTotal = unitMetrics.finishingUnitCost * safeVolume;

  const costBreakdown: QuoteResult["costBreakdown"] = [
    {
      key: "tooling",
      label: "Molde e Ferramentaria",
      labelEn: "Mold & Tooling",
      value: toolingCost,
      percentage: (toolingCost / totalEstimate) * 100,
    },
    {
      key: "material",
      label: `Matéria-Prima (${material.code})`,
      labelEn: `Raw Material (${material.code})`,
      value: matTotal,
      percentage: (matTotal / totalEstimate) * 100,
    },
    {
      key: "molding",
      label: "Injeção, Setup e QC",
      labelEn: "Molding, Setup & QC",
      value: moldRunTotal,
      percentage: (moldRunTotal / totalEstimate) * 100,
    },
    ...(finTotal > 0
      ? [
          {
            key: "finishing" as const,
            label: "Acabamento de Superfície",
            labelEn: "Surface Finishing",
            value: finTotal,
            percentage: (finTotal / totalEstimate) * 100,
          },
        ]
      : []),
  ];

  const tierVolumes = [1000, 10000, 50000, 100000, 250000];
  const volumeTiers: VolumeTierEstimate[] = tierVolumes.map((vol) => {
    const metrics = computeUnitMetrics(
      material,
      complexity,
      finish,
      inputs.cavityCount,
      vol,
      safeWeight,
      tonnage
    );
    const total = toolingCost + metrics.unitPriceExMold * vol;
    return {
      volume: vol,
      unitPrice: metrics.unitPriceExMold,
      amortizedUnitPrice: total / vol,
      totalProject: total,
    };
  });

  const steel = getSteelGrades(safeVolume, inputs.complexityId, material.moldWearFactor);

  return {
    material,
    complexity,
    finish,
    cavityCount: inputs.cavityCount,
    volume: safeVolume,
    partWeightGrams: safeWeight,
    toolingCost,
    toolingCostLow: Math.round((toolingCost * 0.9) / 50) * 50,
    toolingCostHigh: Math.round((toolingCost * 1.15) / 50) * 50,
    materialUnitCost: unitMetrics.materialUnitCost,
    moldingUnitCost: unitMetrics.moldingUnitCost,
    finishingUnitCost: unitMetrics.finishingUnitCost,
    setupUnitCost: unitMetrics.setupUnitCost,
    unitPriceExMold: unitMetrics.unitPriceExMold,
    amortizedMoldPerUnit,
    allInUnitPrice,
    productionSubtotal,
    totalEstimate,
    totalLow: totalEstimate * 0.9,
    totalHigh: totalEstimate * 1.12,
    cycleTimeSeconds: unitMetrics.cycleTimeSeconds,
    estimatedProductionDays,
    leadTimeWeeksMin,
    leadTimeWeeksMax,
    recommendedTonnage: tonnage,
    steelGrade: steel.pt,
    steelGradeEn: steel.en,
    optimalCavities: getOptimalCavities(safeVolume),
    costBreakdown,
    volumeTiers,
  };
}

export function formatEUR(value: number, decimals = 0, lang: "pt" | "en" = "pt"): string {
  return new Intl.NumberFormat(lang === "en" ? "en-GB" : "pt-PT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatNumber(value: number, lang: "pt" | "en" = "pt"): string {
  return new Intl.NumberFormat(lang === "en" ? "en-GB" : "pt-PT").format(value);
}

export function buildQuoteSummaryText(
  result: QuoteResult,
  sector: SectorId,
  lang: "pt" | "en" = "pt"
): string {
  if (lang === "en") {
    return [
      `Online Estimate — Plastic Injection Molding (Plásticos Bueso)`,
      `Industry: ${SECTOR_LABELS_EN[sector]}`,
      `Material: ${result.material.code} (${result.material.nameEn})`,
      `Mold Cavities: ${result.cavityCount}`,
      `Target Volume: ${formatNumber(result.volume, "en")} units`,
      `Complexity: ${result.complexity.labelEn} (Tolerance ${result.complexity.tolerance})`,
      `Estimated Part Weight: ${result.partWeightGrams} g`,
      `Surface Finish: ${result.finish.labelEn}`,
      `---`,
      `Tooling Investment: ${formatEUR(result.toolingCostLow, 0, "en")} – ${formatEUR(result.toolingCostHigh, 0, "en")}`,
      `Unit Price (Part only): ${formatEUR(result.unitPriceExMold, 3, "en")} / pc`,
      `Unit Price (Amortized mold): ${formatEUR(result.allInUnitPrice, 3, "en")} / pc`,
      `Estimated Project Total: ${formatEUR(result.totalLow, 0, "en")} – ${formatEUR(result.totalHigh, 0, "en")}`,
      `Indicative Lead Time: ${result.leadTimeWeeksMin}–${result.leadTimeWeeksMax} weeks`,
      `Recommended Press: ${result.recommendedTonnage}t | Steel: ${result.steelGradeEn}`,
    ].join("\n");
  }

  return [
    `Estimativa Online — Moldagem por Injeção (Plásticos Bueso)`,
    `Setor: ${sector}`,
    `Material: ${result.material.code} (${result.material.name})`,
    `Cavidades do Molde: ${result.cavityCount}`,
    `Volume Previsto: ${formatNumber(result.volume, "pt")} unidades`,
    `Complexidade: ${result.complexity.label} (Tolerância ${result.complexity.tolerance})`,
    `Peso Estimado da Peça: ${result.partWeightGrams} g`,
    `Acabamento: ${result.finish.label}`,
    `---`,
    `Investimento em Molde: ${formatEUR(result.toolingCostLow, 0, "pt")} – ${formatEUR(result.toolingCostHigh, 0, "pt")}`,
    `Preço Unitário (Peça): ${formatEUR(result.unitPriceExMold, 3, "pt")} / un`,
    `Preço Unitário (c/ Molde diluído): ${formatEUR(result.allInUnitPrice, 3, "pt")} / un`,
    `Total Estimado do Projeto: ${formatEUR(result.totalLow, 0, "pt")} – ${formatEUR(result.totalHigh, 0, "pt")}`,
    `Prazo Indicativo: ${result.leadTimeWeeksMin}–${result.leadTimeWeeksMax} semanas`,
    `Prensa Recomendada: ${result.recommendedTonnage}t | Aço: ${result.steelGrade}`,
  ].join("\n");
}
