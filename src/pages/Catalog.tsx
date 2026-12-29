import { motion, AnimatePresence } from "motion/react";
import { useState, useMemo, useEffect, ImgHTMLAttributes } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Search,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
  ShoppingBag,
  Download,
  Minus,
  Plus,
  Check,
  Info,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { Footer } from "../components/ContactSection";
import CTASection from "../components/CTASection";
import { subscribeToProducts, Product } from "../services/productService";
import { BRAND_MEDIA } from "../data/brandMedia";
import { useLanguage } from "../hooks/useLanguage";
import { useQuoteBasket } from "../hooks/useQuoteBasket";

type CategorySlug =
  | "all"
  | "sofa_feet"
  | "furniture_bars"
  | "accessories"
  | "sanitary"
  | "technical";

type FinishKey =
  | "all"
  | "Chrome"
  | "Brushed Bronze"
  | "Gold"
  | "Matte Black"
  | "Satin Silver";

interface CatalogItem extends Product {
  categorySlug: Exclude<CategorySlug, "all">;
  categoryLabelPt: string;
  categoryLabelEn: string;
  nameEn?: string;
  descriptionEn?: string;
  detailedDescriptionEn?: string;
  material: string;
  availableFinishes: Exclude<FinishKey, "all">[];
  availableDimensions: string[];
  unitsPerBox: number;
  packagingPt: string;
  packagingEn: string;
  moqBoxes: number;
  isIllustrative: boolean;
  enquiryType: "furniture" | "injection" | "galvanoplasty" | "metallization";
}

const FINISH_META: Record<
  Exclude<FinishKey, "all">,
  { labelPt: string; labelEn: string; swatch: string }
> = {
  Chrome: { labelPt: "Cromado", labelEn: "Chrome", swatch: "#D6DBDD" },
  "Brushed Bronze": {
    labelPt: "Bronze Escovado",
    labelEn: "Brushed Bronze",
    swatch: "#B88A52",
  },
  Gold: { labelPt: "Dourado", labelEn: "Gold", swatch: "#C9A654" },
  "Matte Black": { labelPt: "Preto Mate", labelEn: "Matte Black", swatch: "#232A2E" },
  "Satin Silver": { labelPt: "Prata Acetinada", labelEn: "Satin Silver", swatch: "#A8B0B5" },
};

const CURATED_CATALOG: CatalogItem[] = [
  {
    id: "PB-F101",
    name: "Pé de Sofá Cónico Minimal",
    nameEn: "Minimal Conical Sofa Foot",
    category: "Pés de Sofá",
    categorySlug: "sofa_feet",
    categoryLabelPt: "Pés de Sofá",
    categoryLabelEn: "Sofa Feet",
    industry: "Mobiliário",
    description:
      "Pé estrutural em ABS técnico de elevada rigidez com base protetora anti-risco e acabamento metálico galvânico.",
    descriptionEn:
      "Structural sofa foot in high-rigidity technical ABS with anti-scratch glide pad and electroplated metallic finish.",
    detailedDescription:
      "Concebido para fabricantes de sofás e cadeirões contemporâneos. Combina núcleo leve e resistente com fixação reforçada para parafuso M8 ou placa superior de 4 furos. Disponível exclusivamente nos acabamentos e alturas indicados abaixo.",
    detailedDescriptionEn:
      "Engineered for contemporary sofa and armchair manufacturers. Combines a lightweight rigid core with reinforced M8 bolt or 4-hole top-plate mounting. Available exclusively in the finishes and heights listed below.",
    image: BRAND_MEDIA.furnitureFeet,
    images: [BRAND_MEDIA.furnitureFeet, BRAND_MEDIA.chromePlating],
    isFeatured: true,
    material: "ABS Técnico + Base PE",
    availableFinishes: ["Chrome", "Brushed Bronze", "Matte Black"],
    availableDimensions: ["H 100 mm · Ø 45 mm", "H 120 mm · Ø 45 mm", "H 150 mm · Ø 48 mm"],
    unitsPerBox: 100,
    packagingPt: "Caixa reforçada (100 un., embalagem individual protetora)",
    packagingEn: "Reinforced carton (100 pcs, individual protective wrap)",
    moqBoxes: 2,
    isIllustrative: true,
    enquiryType: "furniture",
    specifications:
      "Material: ABS Técnico\nFixação: Parafuso M8 / Placa 4 furos\nCarga estática ref.: 120 kg/pé\nEmbalagem: 100 un./caixa",
  },
  {
    id: "PB-F104",
    name: "Pé Cilíndrico Arquitetural",
    nameEn: "Architectural Cylindrical Foot",
    category: "Pés de Sofá",
    categorySlug: "sofa_feet",
    categoryLabelPt: "Pés de Sofá",
    categoryLabelEn: "Sofa Feet",
    industry: "Mobiliário",
    description:
      "Geometria reta e proporções equilibradas para mobiliário modular, camas estofadas e sofás de linha hoteleira.",
    descriptionEn:
      "Straight geometric profile built for modular seating, upholstered beds, and hospitality lounge furniture.",
    detailedDescription:
      "Desenvolvido para integração fácil em linhas de montagem rápidas. O processo de galvanoplastia assegura uniformidade cromática entre lotes e boa resistência à limpeza frequente.",
    detailedDescriptionEn:
      "Built for fast assembly line integration. Controlled electroplating ensures consistent shade matching across production batches and strong resistance to routine cleaning.",
    image: BRAND_MEDIA.furnitureFeet,
    images: [BRAND_MEDIA.furnitureFeet, BRAND_MEDIA.vacuumMetallization],
    material: "ABS / PP Reforçado",
    availableFinishes: ["Chrome", "Gold", "Satin Silver"],
    availableDimensions: ["H 80 mm · Ø 50 mm", "H 120 mm · Ø 50 mm"],
    unitsPerBox: 120,
    packagingPt: "Caixa standard (120 un.)",
    packagingEn: "Standard carton (120 pcs)",
    moqBoxes: 2,
    isIllustrative: true,
    enquiryType: "furniture",
    specifications:
      "Material: ABS / PP Reforçado\nFixação: Placa universal 60×60 mm\nBase: Feltro ou elastómero\nEmbalagem: 120 un./caixa",
  },
  {
    id: "PB-B201",
    name: "Barra Decorativa Angular de Base",
    nameEn: "Angular Decorative Base Bar",
    category: "Barras de Mobiliário",
    categorySlug: "furniture_bars",
    categoryLabelPt: "Barras de Mobiliário",
    categoryLabelEn: "Furniture Bars",
    industry: "Mobiliário",
    description:
      "Barra longitudinal de acabamento para frentes de sofá, sofás-cama e consolas de design europeu.",
    descriptionEn:
      "Longitudinal trim bar designed for sofa fronts, sleeper sofas, and European-style consoles.",
    detailedDescription:
      "Perfil linear injetado de elevada estabilidade dimensional, preparado para cromagem brilhante ou revestimentos em bronze e preto mate. Ideal para séries industriais de mobiliário.",
    detailedDescriptionEn:
      "Linear injection-molded profile offering tight dimensional stability, finished in bright chrome, brushed bronze, or matte black. Suited to serial furniture production.",
    image: BRAND_MEDIA.chromePlating,
    images: [BRAND_MEDIA.chromePlating, BRAND_MEDIA.furnitureFeet],
    isFeatured: true,
    material: "ABS Grau Galvânico",
    availableFinishes: ["Chrome", "Brushed Bronze", "Matte Black"],
    availableDimensions: ["180 mm × 24 mm", "240 mm × 28 mm", "320 mm × 28 mm"],
    unitsPerBox: 50,
    packagingPt: "Caixa com separadores alveolares (50 un.)",
    packagingEn: "Divider carton (50 pcs)",
    moqBoxes: 3,
    isIllustrative: true,
    enquiryType: "furniture",
    specifications:
      "Material: ABS Grau Galvânico\nAcabamento: Galvanoplastia ou revestimento\nFixação: Cavilhas traseiras / cola técnica\nEmbalagem: 50 un./caixa",
  },
  {
    id: "PB-A302",
    name: "Ponteira e Espaçador Técnico",
    nameEn: "Decorative Cap & Spacer Set",
    category: "Acessórios",
    categorySlug: "accessories",
    categoryLabelPt: "Acessórios",
    categoryLabelEn: "Accessories",
    industry: "Mobiliário",
    description:
      "Conjunto de ponteiras, anilhas e detalhes metálicos para remate de pés tubulares e estruturas estofadas.",
    descriptionEn:
      "Set of decorative ferrules, collars, and trim accents for tubular legs and upholstered frames.",
    detailedDescription:
      "Pequenos componentes estéticos produzidos em moldes multicavidade para manter elevada competitividade em volume e consistência de encaixe.",
    detailedDescriptionEn:
      "Compact aesthetic trims produced in multi-cavity tooling to deliver tight fit consistency and unit-cost efficiency at scale.",
    image: BRAND_MEDIA.vacuumMetallization,
    images: [BRAND_MEDIA.vacuumMetallization, BRAND_MEDIA.furnitureFeet],
    material: "ABS / PA6",
    availableFinishes: ["Gold", "Brushed Bronze", "Chrome", "Satin Silver"],
    availableDimensions: ["Ø 25 mm × 30 mm", "Ø 32 mm × 35 mm", "Ø 40 mm × 40 mm"],
    unitsPerBox: 250,
    packagingPt: "Sacos selados em caixa (250 un.)",
    packagingEn: "Sealed inner bags in carton (250 pcs)",
    moqBoxes: 2,
    isIllustrative: true,
    enquiryType: "furniture",
    specifications:
      "Material: ABS / PA6\nTolerância de encaixe: ±0.10 mm\nProcesso: Injeção + acabamento metálico\nEmbalagem: 250 un./caixa",
  },
  {
    id: "PB-S401",
    name: "Espelho e Botão de Descarga Cromado",
    nameEn: "Chrome-Plated Flush Actuator Trim",
    category: "Sanitários",
    categorySlug: "sanitary",
    categoryLabelPt: "Sanitários",
    categoryLabelEn: "Sanitary",
    industry: "Sanitários",
    description:
      "Componente sanitário em ABS galvânico com resistência elevada à humidade, condensação e produtos de limpeza.",
    descriptionEn:
      "Sanitary actuator trim in electroplated ABS engineered for humidity, condensation, and routine cleaner resistance.",
    detailedDescription:
      "Desenvolvido para autoclismos e acessórios de casa de banho com acabamento espelhado uniforme e elevada aderência metal-polímero.",
    detailedDescriptionEn:
      "Developed for cisterns and bathroom hardware requiring mirror-uniform finish and dependable metal-to-polymer adhesion.",
    image: BRAND_MEDIA.sanitaryChrome,
    images: [BRAND_MEDIA.sanitaryChrome, BRAND_MEDIA.chromePlating],
    isFeatured: true,
    material: "ABS Grau Sanitário",
    availableFinishes: ["Chrome", "Brushed Bronze", "Matte Black"],
    availableDimensions: ["210 mm × 140 mm", "245 mm × 165 mm"],
    unitsPerBox: 40,
    packagingPt: "Caixa com proteção individual (40 un.)",
    packagingEn: "Individually protected carton (40 pcs)",
    moqBoxes: 3,
    isIllustrative: true,
    enquiryType: "galvanoplasty",
    specifications:
      "Material: ABS Grau Sanitário\nProcesso: Galvanoplastia multicamada\nResistência: Ambientes húmidos\nEmbalagem: 40 un./caixa",
  },
  {
    id: "PB-S405",
    name: "Roseta e Corpo de Chuveiro Metalizado",
    nameEn: "Metallized Shower Rosette & Body",
    category: "Sanitários",
    categorySlug: "sanitary",
    categoryLabelPt: "Sanitários",
    categoryLabelEn: "Sanitary",
    industry: "Sanitários",
    description:
      "Componentes decorativos e funcionais para colunas de duche e torneiras, disponíveis em cromado e prata acetinada.",
    descriptionEn:
      "Functional and decorative housings for shower columns and mixers, available in chrome and satin silver.",
    detailedDescription:
      "Produção orientada para redução de peso face ao latão tradicional, preservando o aspeto metálico premium e proteção contra corrosão.",
    detailedDescriptionEn:
      "Engineered as a lightweight alternative to traditional brass while retaining a crisp metallic appearance and corrosion protection.",
    image: BRAND_MEDIA.sanitaryChrome,
    images: [BRAND_MEDIA.sanitaryChrome, BRAND_MEDIA.vacuumMetallization],
    material: "ABS / PC-ABS",
    availableFinishes: ["Chrome", "Satin Silver"],
    availableDimensions: ["Ø 60 mm", "Ø 75 mm", "Ø 90 mm"],
    unitsPerBox: 80,
    packagingPt: "Caixa compartimentada (80 un.)",
    packagingEn: "Compartment carton (80 pcs)",
    moqBoxes: 3,
    isIllustrative: true,
    enquiryType: "galvanoplasty",
    specifications:
      "Material: ABS / PC-ABS\nAcabamento: Cromado / Prata Acetinada\nUso: Casa de banho e hotelaria\nEmbalagem: 80 un./caixa",
  },
  {
    id: "PB-T501",
    name: "Invólucro Técnico por Injeção de Precisão",
    nameEn: "Precision Injection-Molded Technical Housing",
    category: "Componentes Técnicos",
    categorySlug: "technical",
    categoryLabelPt: "Componentes Técnicos",
    categoryLabelEn: "Technical Components",
    industry: "Industrial",
    description:
      "Exemplo de peça estrutural injetada em polímeros de engenharia (PA6, POM, PBT ou PC-ABS) sob desenho do cliente.",
    descriptionEn:
      "Illustrative structural part molded in engineering polymers (PA6, POM, PBT, or PC-ABS) built to customer drawings.",
    detailedDescription:
      "Desenvolvemos e produzimos peças técnicas à medida em Braga, desde análise DFM e conceção do molde até injeção em série e acabamento secundário.",
    detailedDescriptionEn:
      "Custom technical components manufactured in Braga — from DFM review and tooling coordination through serial molding and secondary finishing.",
    image: BRAND_MEDIA.injectionFloor,
    images: [BRAND_MEDIA.injectionFloor, BRAND_MEDIA.heroFactory],
    material: "PA6-GF / PC-ABS / POM (sob projeto)",
    availableFinishes: ["Matte Black", "Satin Silver", "Chrome"],
    availableDimensions: ["Sob especificação CAD (STEP/IGES)"],
    unitsPerBox: 100,
    packagingPt: "Embalagem industrial à medida",
    packagingEn: "Custom industrial packaging",
    moqBoxes: 1,
    isIllustrative: true,
    enquiryType: "injection",
    specifications:
      "Materiais: PA6, POM, PBT, ABS, PC-ABS\nProcesso: Injeção 50t–1000t\nFormatos CAD: STEP, IGES, STL\nControlo: Inspeção dimensional em série",
  },
  {
    id: "PB-T504",
    name: "Refletor e Aro Decorativo Metalizado a Vácuo",
    nameEn: "Vacuum-Metallized Reflector & Bezel",
    category: "Componentes Técnicos",
    categorySlug: "technical",
    categoryLabelPt: "Componentes Técnicos",
    categoryLabelEn: "Technical Components",
    industry: "Automóvel",
    description:
      "Exemplo de componente refletivo ou decorativo produzido com deposição metálica em câmara de vácuo.",
    descriptionEn:
      "Illustrative reflective or decorative component finished via high-uniformity vacuum chamber metallic deposition.",
    detailedDescription:
      "Aplicado em óticas, iluminação técnica e painéis de destaque. A especificação exata do revestimento (incluindo verniz base e selagem protetora) é validada caso a caso com a engenharia de produção.",
    detailedDescriptionEn:
      "Used in optics, technical lighting, and accent bezels. Exact coating stack (base coat, metallic deposition, protective topcoat) is validated per project with production engineering.",
    image: BRAND_MEDIA.restorationReflector,
    images: [BRAND_MEDIA.restorationReflector, BRAND_MEDIA.vacuumMetallization],
    material: "PC / PBT / ABS",
    availableFinishes: ["Chrome", "Satin Silver", "Gold"],
    availableDimensions: ["Sob projeto (peças pequenas e médias)"],
    unitsPerBox: 60,
    packagingPt: "Tabuleiros anti-risco (60 un.)",
    packagingEn: "Anti-scratch trays (60 pcs)",
    moqBoxes: 2,
    isIllustrative: true,
    enquiryType: "metallization",
    specifications:
      "Material base: PC / PBT / ABS\nProcesso: Metalização a vácuo\nAcabamento: Alta refletividade\nNota: Processo confirmado na fase técnica",
  },
];

function mapFirestoreProduct(p: Product): CatalogItem {
  const catLower = (p.category || "").toLowerCase();
  const indLower = (p.industry || "").toLowerCase();
  let categorySlug: CatalogItem["categorySlug"] = "technical";
  if (catLower.includes("pé") || catLower.includes("sofá") || catLower.includes("foot")) {
    categorySlug = "sofa_feet";
  } else if (catLower.includes("barra") || catLower.includes("bar")) {
    categorySlug = "furniture_bars";
  } else if (catLower.includes("acessório") || catLower.includes("access")) {
    categorySlug = "accessories";
  } else if (catLower.includes("sanit") || indLower.includes("sanit")) {
    categorySlug = "sanitary";
  }

  return {
    ...p,
    categorySlug,
    categoryLabelPt: p.category || "Componentes",
    categoryLabelEn: p.category || "Components",
    material: "ABS / Polímero Técnico",
    availableFinishes: ["Chrome", "Brushed Bronze", "Matte Black"],
    availableDimensions: ["Sob especificação"],
    unitsPerBox: 100,
    packagingPt: "Caixa standard industrial (100 un.)",
    packagingEn: "Standard industrial carton (100 pcs)",
    moqBoxes: 1,
    isIllustrative: false,
    enquiryType:
      categorySlug === "sanitary"
        ? "galvanoplasty"
        : categorySlug === "technical"
          ? "injection"
          : "furniture",
  };
}

const LazyImage = ({
  src,
  alt,
  className = "",
  imgClassName = "",
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { imgClassName?: string }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#EAE8E2] dark:bg-[#1F2E36] ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#17252C]/25 dark:text-[#B9C1C3]/30" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          isLoaded ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
        onLoad={() => setIsLoaded(true)}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        {...props}
      />
    </div>
  );
};

export default function Catalog() {
  const { lang, t } = useLanguage();
  const { addItem, totalItemsCount, setIsDrawerOpen } = useQuoteBasket();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCatParam = searchParams.get("categoria") as CategorySlug | null;
  const validInitialCat: CategorySlug =
    initialCatParam &&
    ["all", "sofa_feet", "furniture_bars", "accessories", "sanitary", "technical"].includes(
      initialCatParam
    )
      ? initialCatParam
      : "all";

  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>(validInitialCat);
  const [selectedFinish, setSelectedFinish] = useState<FinishKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"ref" | "name">("ref");
  const [currentPage, setCurrentPage] = useState(1);

  // Modal & Configurator state
  const [selectedProduct, setSelectedProduct] = useState<CatalogItem | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [configFinish, setConfigFinish] = useState<Exclude<FinishKey, "all">>("Chrome");
  const [configDimension, setConfigDimension] = useState<string>("");
  const [configQty, setConfigQty] = useState<number>(2);
  const [configNotes, setConfigNotes] = useState<string>("");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const itemsPerPage = 6;

  useEffect(() => {
    const unsubscribe = subscribeToProducts((data) => {
      setDbProducts(data);
    });
    return () => unsubscribe();
  }, []);

  // Keep category synced with URL ?categoria=
  useEffect(() => {
    const cat = searchParams.get("categoria") as CategorySlug | null;
    if (
      cat &&
      ["all", "sofa_feet", "furniture_bars", "accessories", "sanitary", "technical"].includes(cat)
    ) {
      setSelectedCategory(cat);
    } else if (!cat) {
      setSelectedCategory("all");
    }
  }, [searchParams]);

  // ESC to close modal
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProduct(null);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProduct ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProduct]);

  const allItems = useMemo<CatalogItem[]>(() => {
    const dbMapped = dbProducts
      .filter((p) => p.image && !p.image.includes("picsum.photos"))
      .map(mapFirestoreProduct);
    if (dbMapped.length === 0) return CURATED_CATALOG;
    const dbIds = new Set(dbMapped.map((d) => d.id));
    const curatedExtras = CURATED_CATALOG.filter((c) => !dbIds.has(c.id));
    return [...dbMapped, ...curatedExtras];
  }, [dbProducts]);

  const categoryTabs: { key: CategorySlug; labelPt: string; labelEn: string }[] = [
    { key: "all", labelPt: "Todos", labelEn: "All" },
    { key: "sofa_feet", labelPt: "Pés de Sofá", labelEn: "Sofa Feet" },
    { key: "furniture_bars", labelPt: "Barras", labelEn: "Bars" },
    { key: "accessories", labelPt: "Acessórios", labelEn: "Accessories" },
    { key: "sanitary", labelPt: "Sanitários", labelEn: "Sanitary" },
    { key: "technical", labelPt: "Técnicos", labelEn: "Technical" },
  ];

  const finishOptions: { key: FinishKey; labelPt: string; labelEn: string; swatch?: string }[] = [
    { key: "all", labelPt: "Todos os acabamentos", labelEn: "All finishes" },
    ...Object.entries(FINISH_META).map(([key, meta]) => ({
      key: key as Exclude<FinishKey, "all">,
      labelPt: meta.labelPt,
      labelEn: meta.labelEn,
      swatch: meta.swatch,
    })),
  ];

  const handleSelectCategory = (slug: CategorySlug) => {
    setSelectedCategory(slug);
    setCurrentPage(1);
    const nextParams = new URLSearchParams(searchParams);
    if (slug === "all") {
      nextParams.delete("categoria");
    } else {
      nextParams.set("categoria", slug);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const filteredItems = useMemo(() => {
    let result = allItems;

    if (selectedCategory !== "all") {
      result = result.filter((item) => item.categorySlug === selectedCategory);
    }

    if (selectedFinish !== "all") {
      result = result.filter((item) => item.availableFinishes.includes(selectedFinish));
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter((item) => {
        const displayName = lang === "en" && item.nameEn ? item.nameEn : item.name;
        const displayCat = lang === "en" ? item.categoryLabelEn : item.categoryLabelPt;
        const displayDesc =
          lang === "en" && item.descriptionEn ? item.descriptionEn : item.description;
        return (
          item.id.toLowerCase().includes(q) ||
          displayName.toLowerCase().includes(q) ||
          displayCat.toLowerCase().includes(q) ||
          displayDesc.toLowerCase().includes(q) ||
          item.industry.toLowerCase().includes(q) ||
          item.material.toLowerCase().includes(q)
        );
      });
    }

    return [...result].sort((a, b) => {
      if (sortBy === "name") {
        const na = lang === "en" && a.nameEn ? a.nameEn : a.name;
        const nb = lang === "en" && b.nameEn ? b.nameEn : b.name;
        return na.localeCompare(nb);
      }
      return a.id.localeCompare(b.id);
    });
  }, [allItems, selectedCategory, selectedFinish, searchQuery, sortBy, lang]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedFinish, searchQuery, sortBy]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredItems.slice(start, start + itemsPerPage);
  }, [filteredItems, currentPage]);

  const openProductModal = (item: CatalogItem) => {
    setSelectedProduct(item);
    setSelectedImageIndex(0);
    setConfigFinish(item.availableFinishes[0] || "Chrome");
    setConfigDimension(item.availableDimensions[0] || "");
    setConfigQty(item.moqBoxes || 1);
    setConfigNotes("");
    setAddedFeedback(false);
  };

  const handleAddToBasket = () => {
    if (!selectedProduct) return;
    const finishLabel =
      lang === "en" ? FINISH_META[configFinish].labelEn : FINISH_META[configFinish].labelPt;
    addItem({
      reference: selectedProduct.id,
      name: lang === "en" && selectedProduct.nameEn ? selectedProduct.nameEn : selectedProduct.name,
      category: lang === "en" ? selectedProduct.categoryLabelEn : selectedProduct.categoryLabelPt,
      image: selectedProduct.images?.[0] || selectedProduct.image,
      finish: finishLabel,
      dimension: configDimension,
      quantity: configQty,
      unitsPerBox: selectedProduct.unitsPerBox,
      packaging: lang === "en" ? selectedProduct.packagingEn : selectedProduct.packagingPt,
      notes: configNotes.trim() || undefined,
    });
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      setSelectedProduct(null);
    }, 550);
  };

  const handleDirectQuote = () => {
    if (!selectedProduct) return;
    const displayName =
      lang === "en" && selectedProduct.nameEn ? selectedProduct.nameEn : selectedProduct.name;
    const finishLabel =
      lang === "en" ? FINISH_META[configFinish].labelEn : FINISH_META[configFinish].labelPt;
    const totalU = configQty * selectedProduct.unitsPerBox;
    const summary =
      lang === "pt"
        ? `Referência: ${selectedProduct.id} — ${displayName}\nAcabamento: ${finishLabel}\nDimensão: ${configDimension}\nQuantidade: ${configQty} caixa(s) (${totalU} un.)${configNotes.trim() ? `\nNotas: ${configNotes.trim()}` : ""}`
        : `Reference: ${selectedProduct.id} — ${displayName}\nFinish: ${finishLabel}\nDimension: ${configDimension}\nQuantity: ${configQty} box(es) (${totalU} pcs)${configNotes.trim() ? `\nNotes: ${configNotes.trim()}` : ""}`;

    setSelectedProduct(null);
    window.dispatchEvent(
      new CustomEvent("openQuote", {
        detail: {
          enquiryType: selectedProduct.enquiryType,
          sector: selectedProduct.industry,
          message: summary,
        },
      })
    );
  };

  const handleDownloadSpecSheet = (item: CatalogItem) => {
    const displayName = lang === "en" && item.nameEn ? item.nameEn : item.name;
    const finishList = item.availableFinishes
      .map((f) => (lang === "en" ? FINISH_META[f].labelEn : FINISH_META[f].labelPt))
      .join(", ");
    const content = [
      `PLÁSTICOS BUESO — ${lang === "pt" ? "Ficha Técnica Indicativa" : "Indicative Spec Sheet"}`,
      `Ref: ${item.id}`,
      `${lang === "pt" ? "Produto" : "Product"}: ${displayName}`,
      `${lang === "pt" ? "Material" : "Material"}: ${item.material}`,
      `${lang === "pt" ? "Acabamentos disponíveis" : "Available finishes"}: ${finishList}`,
      `${lang === "pt" ? "Dimensões disponíveis" : "Available dimensions"}: ${item.availableDimensions.join(" | ")}`,
      `${lang === "pt" ? "Embalagem" : "Packaging"}: ${lang === "en" ? item.packagingEn : item.packagingPt}`,
      `${lang === "pt" ? "MOQ indicativo" : "Indicative MOQ"}: ${item.moqBoxes} ${lang === "pt" ? "caixa(s)" : "box(es)"} (${item.moqBoxes * item.unitsPerBox} ${lang === "pt" ? "un." : "pcs"})`,
      "",
      lang === "pt" ? item.detailedDescription || item.description : item.detailedDescriptionEn || item.descriptionEn || item.description,
      "",
      lang === "pt"
        ? "Nota: Referência ilustrativa sujeita a confirmação comercial e técnica junto da fábrica em Braga (geral@bueso.pt)."
        : "Note: Illustrative reference subject to commercial and technical confirmation with our Braga facility (geral@bueso.pt).",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.id}_spec_${lang}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const clearAllFilters = () => {
    setSelectedCategory("all");
    setSelectedFinish("all");
    setSearchQuery("");
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("categoria");
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F3F2EE] dark:bg-[#101A1F] text-[#17252C] dark:text-[#F3F2EE] transition-colors duration-200 selection:bg-[#B88A52] selection:text-white">
      <Navbar />

      <main>
        {/* Editorial Catalog Header */}
        <section className="bg-[#17252C] text-[#F3F2EE] pt-28 pb-16 px-6 border-b border-[#B9C1C3]/15">
          <div className="max-w-screen-2xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B88A52] mb-4">
                  {t("Catálogo B2B · Mobiliário, Sanitários & Técnicos", "B2B Catalogue · Furniture, Sanitary & Technical")}
                </div>
                <h1 className="display-large text-[#F3F2EE] mb-5">
                  {t("Produtos & Componentes", "Products & Components")}
                </h1>
                <p className="text-base md:text-lg text-[#B9C1C3] leading-relaxed">
                  {t(
                    "Configure acabamento, dimensão e quantidade em caixas para criar um pedido de orçamento multi-referência — sem comprometer com encomenda imediata.",
                    "Configure finish, dimensions, and box quantities to build a multi-reference quotation request — not a binding online order."
                  )}
                </p>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-[#B9C1C3]/85 max-w-sm border border-[#B9C1C3]/20 p-4 bg-[#101A1F]/40">
                <Info size={16} className="text-[#B88A52] shrink-0 mt-0.5" />
                <span>
                  {t(
                    "As referências ilustradas servem de base à orçamentação. A disponibilidade, cores e MOQ finais são confirmados pela equipa comercial em Braga.",
                    "Displayed references guide quotation requests. Final availability, finishes, and MOQ are confirmed by our commercial team in Braga."
                  )}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Search Bar */}
        <section className="sticky top-[72px] z-30 bg-[#F3F2EE]/95 dark:bg-[#101A1F]/95 backdrop-blur-md border-b border-[#17252C]/12 dark:border-[#B9C1C3]/15 px-6 py-4">
          <div className="max-w-screen-2xl mx-auto flex flex-col gap-4">
            {/* Row 1: Category Tabs + Search + Sort */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0 custom-scrollbar">
                {categoryTabs.map((tab) => {
                  const active = selectedCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      id={`catalog-cat-${tab.key}`}
                      type="button"
                      onClick={() => handleSelectCategory(tab.key)}
                      className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? "bg-[#17252C] text-[#F3F2EE] dark:bg-[#B88A52] dark:text-white"
                          : "text-[#303E45] dark:text-[#B9C1C3] hover:text-[#17252C] dark:hover:text-[#F3F2EE] hover:bg-[#17252C]/5 dark:hover:bg-white/5"
                      }`}
                    >
                      {lang === "en" ? tab.labelEn : tab.labelPt}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 w-full lg:w-auto">
                <div className="relative flex-1 lg:w-72">
                  <Search
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#303E45]/50 dark:text-[#B9C1C3]/50"
                  />
                  <input
                    id="catalog-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t("Pesquisar ref., nome ou categoria...", "Search ref., name or category...")}
                    className="w-full pl-10 pr-9 py-2 bg-white dark:bg-[#17252C] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 text-xs text-[#17252C] dark:text-[#F3F2EE] placeholder:text-[#303E45]/50 dark:placeholder:text-[#B9C1C3]/50 focus:border-[#B88A52] outline-none"
                    aria-label={t("Pesquisar produtos", "Search products")}
                  />
                  {searchQuery && (
                    <button
                      id="clear-search-btn"
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#303E45]/50 hover:text-[#B88A52]"
                      aria-label={t("Limpar pesquisa", "Clear search")}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "ref" | "name")}
                  className="px-3 py-2 bg-white dark:bg-[#17252C] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 text-xs font-medium text-[#17252C] dark:text-[#F3F2EE] focus:border-[#B88A52] outline-none shrink-0"
                  aria-label={t("Ordenar produtos", "Sort products")}
                >
                  <option value="ref">{t("Ref.", "Ref.")}</option>
                  <option value="name">{t("Nome A–Z", "Name A–Z")}</option>
                </select>
              </div>
            </div>

            {/* Row 2: Finish filter strip + result counter */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#17252C]/8 dark:border-[#B9C1C3]/12">
              <div className="flex items-center gap-3 overflow-x-auto custom-scrollbar">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#303E45]/60 dark:text-[#B9C1C3]/60 whitespace-nowrap shrink-0">
                  {t("Acabamento:", "Finish:")}
                </span>
                {finishOptions.map((fin) => {
                  const active = selectedFinish === fin.key;
                  return (
                    <button
                      key={fin.key}
                      type="button"
                      onClick={() => setSelectedFinish(fin.key)}
                      className={`inline-flex items-center gap-1.5 text-xs whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors ${
                        active
                          ? "border-[#B88A52] font-semibold text-[#17252C] dark:text-[#F3F2EE]"
                          : "border-transparent text-[#303E45]/75 dark:text-[#B9C1C3]/75 hover:text-[#17252C] dark:hover:text-[#F3F2EE]"
                      }`}
                    >
                      {fin.swatch && (
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-[#17252C]/20 dark:border-white/20 shrink-0"
                          style={{ backgroundColor: fin.swatch }}
                          aria-hidden="true"
                        />
                      )}
                      {lang === "en" ? fin.labelEn : fin.labelPt}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-[#303E45]/75 dark:text-[#B9C1C3]/75 shrink-0">
                <span>
                  {filteredItems.length}{" "}
                  {filteredItems.length === 1
                    ? t("referência", "reference")
                    : t("referências", "references")}
                </span>
                {totalItemsCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setIsDrawerOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[#966D3C] dark:text-[#C99B63] font-semibold hover:underline font-sans"
                  >
                    <ShoppingBag size={13} />
                    <span>
                      {totalItemsCount} {t("no pedido", "in basket")}
                    </span>
                  </button>
                )}
                {(selectedCategory !== "all" || selectedFinish !== "all" || searchQuery.trim()) && (
                  <button
                    id="clear-all-filters-btn"
                    type="button"
                    onClick={clearAllFilters}
                    className="text-[#966D3C] dark:text-[#C99B63] hover:underline font-sans font-semibold"
                  >
                    {t("Limpar filtros", "Clear filters")}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="max-w-screen-2xl mx-auto px-6 py-16">
          <AnimatePresence mode="wait">
            {currentItems.length > 0 ? (
              <motion.div
                key={`${selectedCategory}-${selectedFinish}-${searchQuery}-${currentPage}-${sortBy}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
              >
                {currentItems.map((item) => {
                  const displayName = lang === "en" && item.nameEn ? item.nameEn : item.name;
                  const displayCat =
                    lang === "en" ? item.categoryLabelEn : item.categoryLabelPt;
                  const displayDesc =
                    lang === "en" && item.descriptionEn ? item.descriptionEn : item.description;

                  return (
                    <article
                      key={item.id}
                      className="group bg-white dark:bg-[#17252C] border border-[#17252C]/10 dark:border-[#B9C1C3]/15 flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => openProductModal(item)}
                        className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
                        aria-label={`${t("Configurar", "Configure")} ${displayName}`}
                      >
                        <LazyImage
                          src={item.images && item.images.length > 0 ? item.images[0] : item.image}
                          alt={displayName}
                          className="w-full h-full"
                          imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-3.5 left-3.5 font-mono text-[10px] tracking-[0.12em] uppercase bg-[#17252C]/90 text-[#F3F2EE] px-2.5 py-1">
                          {item.id}
                        </span>
                      </button>

                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-[#B88A52] mb-2">
                          <span>{displayCat}</span>
                          {item.isIllustrative && (
                            <span className="text-[#303E45]/55 dark:text-[#B9C1C3]/55">
                              {t("Ref. ilustrativa", "Illustrative")}
                            </span>
                          )}
                        </div>

                        <h2 className="text-xl font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE] mb-2 leading-snug">
                          {displayName}
                        </h2>

                        <p className="text-sm text-[#303E45]/80 dark:text-[#B9C1C3]/80 leading-relaxed mb-5 line-clamp-2 flex-1">
                          {displayDesc}
                        </p>

                        {/* Available finish swatches */}
                        <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#17252C]/8 dark:border-[#B9C1C3]/12">
                          <div className="flex items-center gap-1.5">
                            {item.availableFinishes.map((fin) => (
                              <span
                                key={fin}
                                title={
                                  lang === "en"
                                    ? FINISH_META[fin].labelEn
                                    : FINISH_META[fin].labelPt
                                }
                                className="w-3.5 h-3.5 rounded-full border border-[#17252C]/20 dark:border-white/25"
                                style={{ backgroundColor: FINISH_META[fin].swatch }}
                              />
                            ))}
                            <span className="text-[11px] font-mono text-[#303E45]/60 dark:text-[#B9C1C3]/60 ml-1 tabular-nums">
                              {item.unitsPerBox} {t("un./cx", "pcs/box")}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => openProductModal(item)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#17252C] dark:text-[#F3F2EE] hover:text-[#B88A52] dark:hover:text-[#B88A52] transition-colors whitespace-nowrap shrink-0"
                          >
                            {t("Configurar", "Configure")}
                            <ArrowRight size={13} />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            ) : (
              <div className="py-24 text-center border border-dashed border-[#17252C]/15 dark:border-[#B9C1C3]/20 bg-white dark:bg-[#17252C]">
                <Search className="w-9 h-9 mx-auto mb-4 text-[#303E45]/35 dark:text-[#B9C1C3]/35" />
                <h3 className="text-lg font-bold mb-2">
                  {t("Nenhuma referência encontrada", "No references found")}
                </h3>
                <p className="text-sm text-[#303E45]/70 dark:text-[#B9C1C3]/70 mb-6">
                  {t(
                    "Ajuste os filtros de categoria, acabamento ou termo de pesquisa.",
                    "Try adjusting the category, finish, or search query."
                  )}
                </p>
                <button
                  id="empty-state-reset-btn"
                  type="button"
                  onClick={clearAllFilters}
                  className="bg-[#17252C] dark:bg-[#B88A52] text-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#B88A52] transition-colors"
                >
                  {t("Repor Filtros", "Reset Filters")}
                </button>
              </div>
            )}
          </AnimatePresence>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-14 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                disabled={currentPage === 1}
                className="p-3 border border-[#17252C]/15 dark:border-[#B9C1C3]/20 disabled:opacity-30 hover:border-[#B88A52] transition-colors"
                aria-label={t("Página anterior", "Previous page")}
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => {
                    setCurrentPage(page);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`w-10 h-10 font-mono text-xs tabular-nums transition-colors ${
                    currentPage === page
                      ? "bg-[#17252C] text-white dark:bg-[#B88A52]"
                      : "border border-[#17252C]/15 dark:border-[#B9C1C3]/20 hover:border-[#B88A52]"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                disabled={currentPage === totalPages}
                className="p-3 border border-[#17252C]/15 dark:border-[#B9C1C3]/20 disabled:opacity-30 hover:border-[#B88A52] transition-colors"
                aria-label={t("Página seguinte", "Next page")}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </section>

        {/* Product Detail & Configurator Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-[#101A1F]/80 backdrop-blur-sm"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 12 }}
                transition={{ duration: 0.2 }}
                className="relative bg-white dark:bg-[#17252C] border border-[#17252C]/15 dark:border-[#B9C1C3]/20 w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col lg:flex-row shadow-2xl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="product-modal-title"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 z-20 p-2 bg-white/80 dark:bg-[#101A1F]/80 text-[#17252C] dark:text-[#F3F2EE] hover:text-[#B88A52] transition-colors"
                  aria-label={t("Fechar modal", "Close modal")}
                >
                  <X size={20} />
                </button>

                {/* Left: Gallery with smooth crossfade */}
                <div className="lg:w-1/2 bg-[#EAE8E2] dark:bg-[#101A1F] flex flex-col shrink-0">
                  <div className="relative h-[32vh] lg:h-full min-h-[260px] overflow-hidden">
                    <AnimatePresence initial={false}>
                      <motion.img
                        key={selectedImageIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                        src={
                          selectedProduct.images && selectedProduct.images.length > 0
                            ? selectedProduct.images[selectedImageIndex]
                            : selectedProduct.image
                        }
                        alt={
                          lang === "en" && selectedProduct.nameEn
                            ? selectedProduct.nameEn
                            : selectedProduct.name
                        }
                        className="absolute inset-0 w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </AnimatePresence>
                    <div className="absolute top-4 left-4 z-10 font-mono text-[10px] tracking-[0.12em] uppercase bg-[#17252C] text-[#F3F2EE] px-3 py-1.5">
                      Ref: {selectedProduct.id}
                    </div>
                  </div>

                  {selectedProduct.images && selectedProduct.images.length > 1 && (
                    <div className="p-3 bg-[#17252C]/5 dark:bg-black/30 flex gap-2.5 overflow-x-auto border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15">
                      {selectedProduct.images.map((img, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedImageIndex(idx)}
                          className={`w-16 h-16 shrink-0 overflow-hidden border-2 transition-all ${
                            selectedImageIndex === idx
                              ? "border-[#B88A52] opacity-100"
                              : "border-transparent opacity-60 hover:opacity-100"
                          }`}
                          aria-label={`${t("Ver imagem", "View image")} ${idx + 1}`}
                          aria-pressed={selectedImageIndex === idx}
                        >
                          <img
                            src={img}
                            alt=""
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Configurator & Specs */}
                <div className="lg:w-1/2 p-6 sm:p-8 overflow-y-auto custom-scrollbar space-y-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B88A52] mb-1.5">
                      {lang === "en"
                        ? selectedProduct.categoryLabelEn
                        : selectedProduct.categoryLabelPt}
                      {selectedProduct.isIllustrative
                        ? ` · ${t("Referência ilustrativa", "Illustrative reference")}`
                        : ""}
                    </div>
                    <h2
                      id="product-modal-title"
                      className="text-2xl sm:text-3xl font-bold tracking-tight text-[#17252C] dark:text-[#F3F2EE] mb-3"
                    >
                      {lang === "en" && selectedProduct.nameEn
                        ? selectedProduct.nameEn
                        : selectedProduct.name}
                    </h2>
                    <p className="text-sm text-[#303E45]/85 dark:text-[#B9C1C3]/85 leading-relaxed">
                      {lang === "en" && selectedProduct.detailedDescriptionEn
                        ? selectedProduct.detailedDescriptionEn
                        : selectedProduct.detailedDescription || selectedProduct.description}
                    </p>
                  </div>

                  {/* Finish Selector */}
                  <div className="pt-4 border-t border-[#17252C]/10 dark:border-[#B9C1C3]/15">
                    <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#17252C] dark:text-[#F3F2EE] mb-3">
                      {t("1. Acabamento disponível", "1. Available finish")}:{" "}
                      <span className="text-[#B88A52]">
                        {lang === "en"
                          ? FINISH_META[configFinish].labelEn
                          : FINISH_META[configFinish].labelPt}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.availableFinishes.map((fin) => {
                        const active = configFinish === fin;
                        return (
                          <button
                            key={fin}
                            type="button"
                            onClick={() => setConfigFinish(fin)}
                            className={`inline-flex items-center gap-2 px-3 py-2 text-xs border transition-colors ${
                              active
                                ? "border-[#B88A52] bg-[#B88A52]/10 text-[#17252C] dark:text-[#F3F2EE] font-semibold"
                                : "border-[#17252C]/15 dark:border-[#B9C1C3]/20 text-[#303E45] dark:text-[#B9C1C3] hover:border-[#17252C]/40"
                            }`}
                          >
                            <span
                              className="w-3 h-3 rounded-full border border-[#17252C]/25 dark:border-white/30"
                              style={{ backgroundColor: FINISH_META[fin].swatch }}
                            />
                            {lang === "en"
                              ? FINISH_META[fin].labelEn
                              : FINISH_META[fin].labelPt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dimension Selector */}
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#17252C] dark:text-[#F3F2EE] mb-3">
                      {t("2. Dimensão", "2. Dimension")}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.availableDimensions.map((dim) => {
                        const active = configDimension === dim;
                        return (
                          <button
                            key={dim}
                            type="button"
                            onClick={() => setConfigDimension(dim)}
                            className={`px-3 py-2 font-mono text-xs border transition-colors ${
                              active
                                ? "bg-[#17252C] text-[#F3F2EE] border-[#17252C] dark:bg-[#B88A52] dark:border-[#B88A52]"
                                : "border-[#17252C]/15 dark:border-[#B9C1C3]/20 text-[#303E45] dark:text-[#B9C1C3] hover:border-[#B88A52]"
                            }`}
                          >
                            {dim}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Box Quantity + Notes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#17252C] dark:text-[#F3F2EE] mb-2">
                        {t("3. Quantidade (caixas)", "3. Quantity (boxes)")}
                      </div>
                      <div className="inline-flex items-center border border-[#17252C]/20 dark:border-[#B9C1C3]/25">
                        <button
                          type="button"
                          onClick={() => setConfigQty((q) => Math.max(1, q - 1))}
                          className="p-2.5 hover:bg-[#F3F2EE] dark:hover:bg-[#101A1F] transition-colors"
                          aria-label={t("Diminuir caixas", "Decrease boxes")}
                        >
                          <Minus size={14} />
                        </button>
                        <input
                          type="number"
                          min={1}
                          value={configQty}
                          onChange={(e) =>
                            setConfigQty(Math.max(1, parseInt(e.target.value, 10) || 1))
                          }
                          className="w-16 text-center font-mono text-sm font-semibold tabular-nums bg-transparent outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setConfigQty((q) => q + 1)}
                          className="p-2.5 hover:bg-[#F3F2EE] dark:hover:bg-[#101A1F] transition-colors"
                          aria-label={t("Aumentar caixas", "Increase boxes")}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <div className="mt-1.5 text-[11px] font-mono text-[#303E45]/70 dark:text-[#B9C1C3]/70 tabular-nums">
                        {configQty * selectedProduct.unitsPerBox} {t("un. totais", "total pcs")} ·{" "}
                        {t("MOQ", "MOQ")} {selectedProduct.moqBoxes} {t("cx", "box")}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="product-config-notes"
                        className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#17252C] dark:text-[#F3F2EE] mb-2"
                      >
                        {t("Notas opcionais", "Optional notes")}
                      </label>
                      <input
                        id="product-config-notes"
                        type="text"
                        value={configNotes}
                        onChange={(e) => setConfigNotes(e.target.value)}
                        placeholder={t("Ex.: prazo ou fixação", "e.g. lead time or mounting")}
                        className="w-full px-3 py-2.5 bg-transparent border border-[#17252C]/20 dark:border-[#B9C1C3]/25 text-xs outline-none focus:border-[#B88A52]"
                      />
                    </div>
                  </div>

                  {/* Specs Table */}
                  <div className="bg-[#F3F2EE] dark:bg-[#101A1F] p-5 border border-[#17252C]/10 dark:border-[#B9C1C3]/15 space-y-2.5 text-xs">
                    <div className="flex justify-between gap-4 border-b border-[#17252C]/8 dark:border-[#B9C1C3]/12 pb-2">
                      <span className="font-mono uppercase tracking-[0.1em] text-[#303E45]/65 dark:text-[#B9C1C3]/65">
                        {t("Material", "Material")}
                      </span>
                      <span className="font-semibold text-right">{selectedProduct.material}</span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#17252C]/8 dark:border-[#B9C1C3]/12 pb-2">
                      <span className="font-mono uppercase tracking-[0.1em] text-[#303E45]/65 dark:text-[#B9C1C3]/65">
                        {t("Embalagem", "Packaging")}
                      </span>
                      <span className="font-semibold text-right">
                        {lang === "en"
                          ? selectedProduct.packagingEn
                          : selectedProduct.packagingPt}
                      </span>
                    </div>
                    {selectedProduct.specifications &&
                      selectedProduct.specifications
                        .split("\n")
                        .filter((l) => l.includes(":") && !l.startsWith("Material:") && !l.startsWith("Embalagem:"))
                        .slice(0, 3)
                        .map((line, i) => {
                          const [k, ...v] = line.split(":");
                          return (
                            <div
                              key={i}
                              className="flex justify-between gap-4 border-b border-[#17252C]/8 dark:border-[#B9C1C3]/12 pb-2 last:border-b-0 last:pb-0"
                            >
                              <span className="font-mono uppercase tracking-[0.1em] text-[#303E45]/65 dark:text-[#B9C1C3]/65">
                                {k.trim()}
                              </span>
                              <span className="font-semibold text-right">{v.join(":").trim()}</span>
                            </div>
                          );
                        })}
                  </div>

                  {/* Actions */}
                  <div className="space-y-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handleAddToBasket}
                      className="w-full bg-[#B88A52] hover:bg-[#9A7140] text-white py-3.5 px-5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors flex items-center justify-center gap-2"
                    >
                      {addedFeedback ? (
                        <>
                          <Check size={15} />
                          {t("Adicionado ao Pedido", "Added to Request")}
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={15} />
                          {t("Adicionar ao Cesto de Orçamento", "Add to Quotation Basket")}
                        </>
                      )}
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={handleDirectQuote}
                        className="border border-[#17252C] dark:border-[#B9C1C3]/35 text-[#17252C] dark:text-[#F3F2EE] py-3 px-4 text-xs font-semibold uppercase tracking-[0.1em] hover:bg-[#17252C] hover:text-white dark:hover:bg-white/10 transition-colors"
                      >
                        {t("Orçamento Direto", "Direct Enquiry")}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadSpecSheet(selectedProduct)}
                        className="border border-[#17252C]/20 dark:border-[#B9C1C3]/20 text-[#303E45] dark:text-[#B9C1C3] py-3 px-4 text-xs font-semibold uppercase tracking-[0.1em] hover:border-[#B88A52] hover:text-[#B88A52] transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Download size={13} />
                        {t("Ficha (.txt)", "Spec (.txt)")}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
