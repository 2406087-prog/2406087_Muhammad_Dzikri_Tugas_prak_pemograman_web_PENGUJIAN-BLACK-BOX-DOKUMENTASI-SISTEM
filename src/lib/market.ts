// Mesin harga pasar Dzikri Market.
// Harga 4 kebutuhan pokok dihitung secara deterministik per jendela 40 detik
// sehingga server, API, dan dashboard selalu menampilkan angka yang sama.

export const PRICE_INTERVAL_MS = 40_000;

export type CommodityId = "beras" | "minyak" | "endog" | "terigu";

export interface CommodityConfig {
  id: CommodityId;
  name: string;
  shortName: string;
  unit: string;
  emoji: string;
  basePrice: number;
  minPrice: number;
  maxPrice: number;
  phase: number;
}

export interface MarketItem extends CommodityConfig {
  price: number;
  previousPrice: number;
  change: number;
  changePercent: number;
  direction: "up" | "down" | "flat";
}

export interface MarketSnapshot {
  step: number;
  intervalMs: number;
  updatedAt: string;
  nextUpdateAt: string;
  items: MarketItem[];
}

export const COMMODITIES: CommodityConfig[] = [
  {
    id: "beras",
    name: "Beras Premium",
    shortName: "Beras",
    unit: "kg",
    emoji: "🍚",
    basePrice: 15500,
    minPrice: 14200,
    maxPrice: 16800,
    phase: 0.4,
  },
  {
    id: "minyak",
    name: "Minyak Goreng",
    shortName: "Minyak",
    unit: "liter",
    emoji: "🛢️",
    basePrice: 18000,
    minPrice: 16500,
    maxPrice: 19500,
    phase: 1.9,
  },
  {
    id: "endog",
    name: "Telur Ayam (Endog)",
    shortName: "Endog",
    unit: "kg",
    emoji: "🥚",
    basePrice: 30000,
    minPrice: 27000,
    maxPrice: 33000,
    phase: 3.1,
  },
  {
    id: "terigu",
    name: "Tepung Terigu",
    shortName: "Terigu",
    unit: "kg",
    emoji: "🌾",
    basePrice: 12500,
    minPrice: 11000,
    maxPrice: 14000,
    phase: 4.7,
  },
];

export function getPriceStep(now: number = Date.now()): number {
  return Math.floor(now / PRICE_INTERVAL_MS);
}

export function getPriceAtStep(config: CommodityConfig, step: number): number {
  const amplitude = ((config.maxPrice - config.minPrice) / 2) * 0.85;
  const wave =
    0.55 * Math.sin(step * 1.15 + config.phase) +
    0.3 * Math.sin(step * 0.63 + config.phase * 2.3) +
    0.15 * Math.sin(step * 2.05 + config.phase * 0.7);
  const raw = config.basePrice + amplitude * wave;
  const clamped = Math.min(config.maxPrice, Math.max(config.minPrice, raw));
  return Math.round(clamped / 100) * 100;
}

export function getMarketSnapshot(now: number = Date.now()): MarketSnapshot {
  const step = getPriceStep(now);

  const items: MarketItem[] = COMMODITIES.map((config) => {
    const price = getPriceAtStep(config, step);
    const previousPrice = getPriceAtStep(config, step - 1);
    const change = price - previousPrice;
    const changePercent = previousPrice === 0 ? 0 : (change / previousPrice) * 100;
    return {
      ...config,
      price,
      previousPrice,
      change,
      changePercent,
      direction: change > 0 ? "up" : change < 0 ? "down" : "flat",
    };
  });

  return {
    step,
    intervalMs: PRICE_INTERVAL_MS,
    updatedAt: new Date(step * PRICE_INTERVAL_MS).toISOString(),
    nextUpdateAt: new Date((step + 1) * PRICE_INTERVAL_MS).toISOString(),
    items,
  };
}
