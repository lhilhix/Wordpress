import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export interface BasketItem {
  key: string; // unique composite: ref + finish + dimension
  reference: string;
  name: string;
  category: string;
  image: string;
  finish: string;
  dimension: string;
  quantity: number;
  unitsPerBox: number;
  packaging: string;
  notes?: string;
}

interface QuoteBasketContextType {
  items: BasketItem[];
  totalItemsCount: number;
  totalUnits: number;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
  addItem: (item: Omit<BasketItem, "key">) => void;
  updateItemQty: (key: string, quantity: number) => void;
  updateItemNotes: (key: string, notes: string) => void;
  removeItem: (key: string) => void;
  clearBasket: () => void;
  formatBasketSummary: (lang: "pt" | "en") => string;
}

const BASKET_STORAGE_KEY = "bueso_quote_basket";

const QuoteBasketContext = createContext<QuoteBasketContextType | undefined>(undefined);

export function QuoteBasketProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BasketItem[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(BASKET_STORAGE_KEY);
        if (saved) return JSON.parse(saved) as BasketItem[];
      } catch {
        return [];
      }
    }
    return [];
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const addItem = (incoming: Omit<BasketItem, "key">) => {
    const key = `${incoming.reference}__${incoming.finish}__${incoming.dimension}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key
            ? {
                ...i,
                quantity: i.quantity + incoming.quantity,
                notes: incoming.notes || i.notes,
              }
            : i
        );
      }
      return [...prev, { ...incoming, key }];
    });
    setIsDrawerOpen(true);
  };

  const updateItemQty = (key: string, quantity: number) => {
    const safeQty = Math.max(1, Math.round(quantity));
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: safeQty } : i)));
  };

  const updateItemNotes = (key: string, notes: string) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, notes } : i)));
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearBasket = () => setItems([]);

  const formatBasketSummary = (lang: "pt" | "en") => {
    if (items.length === 0) return "";
    const header =
      lang === "pt"
        ? "Pedido de Orçamento Multi-Referência — Plásticos Bueso"
        : "Multi-Reference Quotation Request — Plásticos Bueso";
    const lines = items.map((item, idx) => {
      const boxLabel = lang === "pt" ? "cx" : "box";
      const totalU = item.quantity * item.unitsPerBox;
      return `${idx + 1}. ${item.reference} — ${item.name} | ${
        lang === "pt" ? "Acabamento" : "Finish"
      }: ${item.finish} | ${
        lang === "pt" ? "Dimensão" : "Size"
      }: ${item.dimension} | ${
        lang === "pt" ? "Qtd" : "Qty"
      }: ${item.quantity} ${boxLabel} (${totalU} ${
        lang === "pt" ? "un." : "pcs"
      })${item.notes ? ` | ${lang === "pt" ? "Notas" : "Notes"}: ${item.notes}` : ""}`;
    });
    const note =
      lang === "pt"
        ? "\nNota: Este pedido corresponde a uma solicitação de orçamento sujeita a confirmação comercial e de disponibilidade."
        : "\nNote: This is a quotation request only, subject to commercial and availability confirmation.";
    return [header, "", ...lines, note].join("\n");
  };

  const totalItemsCount = items.length;
  const totalUnits = items.reduce((acc, i) => acc + i.quantity * i.unitsPerBox, 0);

  return (
    <QuoteBasketContext.Provider
      value={{
        items,
        totalItemsCount,
        totalUnits,
        isDrawerOpen,
        setIsDrawerOpen,
        addItem,
        updateItemQty,
        updateItemNotes,
        removeItem,
        clearBasket,
        formatBasketSummary,
      }}
    >
      {children}
    </QuoteBasketContext.Provider>
  );
}

export function useQuoteBasket(): QuoteBasketContextType {
  const ctx = useContext(QuoteBasketContext);
  if (!ctx) {
    throw new Error("useQuoteBasket must be used within a QuoteBasketProvider");
  }
  return ctx;
}
