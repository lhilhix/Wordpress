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
  pricePerKg: number; // EUR / kg
  density: number; // g / cm³
  cycleFactor: number;
  moldWearFactor: number;
  tempRange: string;
  application: string;
}

export interface ComplexitySpec {
  id: ComplexityId;
  label: string;
  shortDesc: string;
  details: string;
  moldCostMultiplier: number;
  cycleMultiplier: number;
  leadTimeWeeksBase: number;
  tolerance: string;
}

export interface FinishSpec {
  id: FinishId;
  label: string;
  unitCostAdder: number; // EUR / unit base (scaled by weight)
  moldAdder: number; // EUR fixed tooling impact
  extraLeadWeeks: number;
  description: string;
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
  optimalCavities: CavityCount;
  costBreakdown: {
    label: string;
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
    pricePerKg: 2.15,
    density: 0.91,
    cycleFactor: 0.92,
    moldWearFactor: 1.0,
    tempRange: "-10°C a 100°C",
    application: "Embalagens, bens de consumo, tampas e vedantes",
  },
  {
    id: "abs",
    code: "ABS",
    name: "Acrilonitrila Butadieno Estireno",
    pricePerKg: 3.1,
    density: 1.05,
    cycleFactor: 1.0,
    moldWearFactor: 1.05,
    tempRange: "-20°C a 85°C",
    application: "Caixas de proteção, interiores automóveis, cromagem",
  },
  {
    id: "pom",
    code: "POM",
    name: "Polioximetileno (Acetal)",
    pricePerKg: 4.35,
    density: 1.41,
    cycleFactor: 1.08,
    moldWearFactor: 1.1,
    tempRange: "-40°C a 120°C",
    application: "Engrenagens, rolamentos, mecanismos de baixo atrito",
  },
  {
    id: "pc",
    code: "PC",
    name: "Policarbonato",
    pricePerKg: 4.9,
    density: 1.2,
    cycleFactor: 1.15,
    moldWearFactor: 1.14,
    tempRange: "-40°C a 135°C",
    application: "Dispositivos médicos, ótica, caixas transparentes",
  },
  {
    id: "pa66_gf30",
    code: "PA66 GF30",
    name: "Poliamida 66 (30% Fibra de Vidro)",
    pricePerKg: 5.4,
    density: 1.36,
    cycleFactor: 1.18,
    moldWearFactor: 1.28,
    tempRange: "-40°C a 150°C",
    application: "Conectores industriais, peças estruturais e térmicas",
  },
  {
    id: "pbt",
    code: "PBT",
    name: "Polibutileno Tereftalato",
    pricePerKg: 4.6,
    density: 1.31,
    cycleFactor: 1.1,
    moldWearFactor: 1.16,
    tempRange: "-40°C a 140°C",
    application: "Conectores elétricos, componentes sob capô",
  },
  {
    id: "tpe",
    code: "TPE",
    name: "Elastómero Termoplástico",
    pricePerKg: 4.8,
    density: 1.12,
    cycleFactor: 1.22,
    moldWearFactor: 1.06,
    tempRange: "-30°C a 90°C",
    application: "Pegas ergonómicas, vedantes e sobremoldagem",
  },
  {
    id: "pps",
    code: "PPS GF40",
    name: "Sulfeto de Polifenileno",
    pricePerKg: 14.5,
    density: 1.65,
    cycleFactor: 1.35,
    moldWearFactor: 1.38,
    tempRange: "-40°C a 220°C",
    application: "Válvulas hidráulicas, química e alta temperatura",
  },
];

export const CAVITY_OPTIONS: {
  count: CavityCount;
  label: string;
  subtitle: string;
  idealFor: string;
}[] = [
  {
    count: 1,
    label: "1 Cavidade",
    subtitle: "Protótipo / baixa série",
    idealFor: "Até 10.000 un.",
  },
  {
    count: 2,
    label: "2 Cavidades",
    subtitle: "Série intermédia",
    idealFor: "10.000 – 35.000 un.",
  },
  {
    count: 4,
    label: "4 Cavidades",
    subtitle: "Produção média-alta",
    idealFor: "35.000 – 120.000 un.",
  },
  {
    count: 8,
    label: "8 Cavidades",
    subtitle: "Alta cadência",
    idealFor: "120.000 – 400.000 un.",
  },
  {
    count: 16,
    label: "16 Cavidades",
    subtitle: "Produção em massa",
    idealFor: "Mais de 400.000 un.",
  },
];

export const COMPLEXITY_LEVELS: ComplexitySpec[] = [
  {
    id: "simple",
    label: "Simples",
    shortDesc: "Geometria aberta, extração direta",
    details: "Sem deslizadores (sliders), espessura uniforme e linha de partição plana.",
    moldCostMultiplier: 1.0,
    cycleMultiplier: 1.0,
    leadTimeWeeksBase: 4,
    tolerance: "±0.15 mm",
  },
  {
    id: "moderate",
    label: "Moderada",
    shortDesc: "Nervuras, furos laterais ou encaixes",
    details: "Requer 1–2 movimentos laterais (sliders) ou elevadores e acabamento cuidado.",
    moldCostMultiplier: 1.45,
    cycleMultiplier: 1.18,
    leadTimeWeeksBase: 6,
    tolerance: "±0.08 mm",
  },
  {
    id: "complex",
    label: "Complexa",
    shortDesc: "Múltiplos cortes negativos e roscas",
    details: "Geometria multi-eixo, câmara quente e vários núcleos móveis sincronizados.",
    moldCostMultiplier: 2.1,
    cycleMultiplier: 1.38,
    leadTimeWeeksBase: 8,
    tolerance: "±0.04 mm",
  },
  {
    id: "precision",
    label: "Alta Precisão",
    shortDesc: "Micro-tolerâncias e controlo CMM",
    details: "Acabamento óptico ou grau médico/automóvel crítico com validação SPC dedicada.",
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
    unitCostAdder: 0,
    moldAdder: 0,
    extraLeadWeeks: 0,
    description: "Saída direta da injetora com acabamento técnico uniforme.",
  },
  {
    id: "textured",
    label: "Texturado / Fosco (VDI)",
    unitCostAdder: 0.015,
    moldAdder: 950,
    extraLeadWeeks: 1,
    description: "Gravação química ou laser para toque mate e ocultação de riscos.",
  },
  {
    id: "soft_touch",
    label: "Pintura Soft-Touch",
    unitCostAdder: 0.19,
    moldAdder: 350,
    extraLeadWeeks: 1,
    description: "Revestimento aveludado tátil de elevada resistência UV.",
  },
  {
    id: "vacuum_metallization",
    label: "Metalização em Vácuo (PVD)",
    unitCostAdder: 0.34,
    moldAdder: 600,
    extraLeadWeeks: 2,
    description: "Camada metálica ultrafina para brilho e proteção funcional.",
  },
  {
    id: "chrome_plating",
    label: "Cromagem Electrolítica",
    unitCostAdder: 0.58,
    moldAdder: 800,
    extraLeadWeeks: 2,
    description: "Acabamento galvânico premium resistente à corrosão (ABS / PC-ABS).",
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

// Realistic cavity scaling factor for mold fabrication cost
const CAVITY_MOLD_MULTIPLIER: Record<CavityCount, number> = {
  1: 1.0,
  2: 1.48,
  4: 2.25,
  8: 3.45,
  16: 5.2,
};

// Machine hourly rate (EUR / hr) mapped to BFI Braga press range (50t – 1000t)
function estimatePressTonnage(
  partWeightGrams: number,
  cavityCount: CavityCount,
  complexityId: ComplexityId,
  density: number
): number {
  const partVolumeCm3 = partWeightGrams / density;
  // Approximate projected area scales with volume^(2/3)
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

function getSteelGrade(
  volume: number,
  complexityId: ComplexityId,
  wearFactor: number
): string {
  if (volume <= 15000 && complexityId === "simple" && wearFactor <= 1.1) {
    return "Alumínio 7075 / Aço P20";
  }
  if (volume <= 100000 && wearFactor <= 1.2) {
    return "Aço Pré-Temperado P20 / 1.2311";
  }
  if (volume <= 350000 || wearFactor > 1.2) {
    return "Aço Temperado H13 / 1.2344";
  }
  return "Aço Ferramenta S136 / Stavax";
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
  // Base cycle time scales mildly with part weight and complexity
  const baseCycleSeconds =
    (12 + Math.pow(Math.max(1, partWeightGrams), 0.42) * 3.1) *
    material.cycleFactor *
    complexity.cycleMultiplier;

  // Larger molds add slight stroke/cooling overhead per shot
  const cavityCycleOverhead = 1 + (Math.log2(cavityCount) * 0.045);
  const cycleTimeSeconds = Math.round(baseCycleSeconds * cavityCycleOverhead * 10) / 10;

  // Runner + purge scrap allowance (decreases with cavity count efficiency)
  const scrapMultiplier = 1.07 + 0.05 / Math.sqrt(cavityCount);
  const materialUnitCost =
    (partWeightGrams / 1000) * material.pricePerKg * scrapMultiplier;

  // Molding cost per piece from press hourly rate and shot yield
  const hourlyRate = getHourlyMachineRate(tonnage);
  const shotsPerHour = 3600 / cycleTimeSeconds;
  const partsPerHour = shotsPerHour * cavityCount;
  const moldingUnitCost = hourlyRate / partsPerHour;

  // Quality inspection / packing overhead scaled mildly by complexity
  const qaAdder =
    complexity.id === "precision"
      ? 0.045
      : complexity.id === "complex"
        ? 0.025
        : 0.012;

  // Finishing cost scaled modestly by part weight
  const weightFinishFactor = Math.min(2.6, Math.max(0.75, partWeightGrams / 45));
  const finishingUnitCost =
    finish.id === "as_molded" ? 0 : finish.unitCostAdder * weightFinishFactor;

  // Batch setup & purge cost amortized across requested volume
  const setupFixedCost = 180 + tonnage * 0.85 + cavityCount * 24;
  const setupUnitCost = setupFixedCost / Math.max(1, volume);

  const rawUnitPrice =
    materialUnitCost + moldingUnitCost + finishingUnitCost + qaAdder + setupUnitCost;

  // Volume discount reflects continuous press runs & bulk resin purchasing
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

  // Base single-cavity tooling cost grows with part weight (steel block size)
  const weightMoldFactor = 1 + Math.min(1.9, Math.pow(safeWeight / 40, 0.55) * 0.48);
  const baseSingleCavityMold = 4800 * weightMoldFactor;
  const wearAdjusted = 1 + (material.moldWearFactor - 1) * 0.55;
  const toolingCost = Math.round(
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

  // Estimate production run days (2 shifts / 16h effective molding per day)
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

  const costBreakdown = [
    {
      label: "Molde e Ferramentaria",
      value: toolingCost,
      percentage: (toolingCost / totalEstimate) * 100,
    },
    {
      label: `Matéria-Prima (${material.code})`,
      value: matTotal,
      percentage: (matTotal / totalEstimate) * 100,
    },
    {
      label: "Injeção, Setup e QC",
      value: moldRunTotal,
      percentage: (moldRunTotal / totalEstimate) * 100,
    },
    ...(finTotal > 0
      ? [
          {
            label: "Acabamento de Superfície",
            value: finTotal,
            percentage: (finTotal / totalEstimate) * 100,
          },
        ]
      : []),
  ];

  // Volume comparison tiers to illustrate economies of scale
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
    steelGrade: getSteelGrade(safeVolume, inputs.complexityId, material.moldWearFactor),
    optimalCavities: getOptimalCavities(safeVolume),
    costBreakdown,
    volumeTiers,
  };
}

export function formatEUR(value: number, decimals = 0): string {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("pt-PT").format(value);
}

export function buildQuoteSummaryText(result: QuoteResult, sector: SectorId): string {
  return [
    `Estimativa Online — Moldagem por Injeção (Plásticos Bueso)`,
    `Setor: ${sector}`,
    `Material: ${result.material.code} (${result.material.name})`,
    `Cavidades do Molde: ${result.cavityCount}`,
    `Volume Previsto: ${formatNumber(result.volume)} unidades`,
    `Complexidade: ${result.complexity.label} (Tolerância ${result.complexity.tolerance})`,
    `Peso Estimado da Peça: ${result.partWeightGrams} g`,
    `Acabamento: ${result.finish.label}`,
    `---`,
    `Investimento em Molde: ${formatEUR(result.toolingCostLow)} – ${formatEUR(result.toolingCostHigh)}`,
    `Preço Unitário (Peça): ${formatEUR(result.unitPriceExMold, 3)} / un`,
    `Preço Unitário (c/ Molde diluído): ${formatEUR(result.allInUnitPrice, 3)} / un`,
    `Total Estimado do Projeto: ${formatEUR(result.totalLow)} – ${formatEUR(result.totalHigh)}`,
    `Prazo Indicativo: ${result.leadTimeWeeksMin}–${result.leadTimeWeeksMax} semanas`,
    `Prensa Recomendada: ${result.recommendedTonnage}t | Aço: ${result.steelGrade}`,
  ].join("\n");
}
