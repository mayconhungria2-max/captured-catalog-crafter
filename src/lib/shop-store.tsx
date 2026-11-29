import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct, sizePrice, type Product } from "./catalog";
import { findCoupon } from "./cart-math";
import { normalizeCart } from "./cart-validation";

export type CartItem = { slug: string; color: string; size: string; quantity: number };
export type ResolvedCartItem = CartItem & { product: Product; unitPrice: number | null; image: string; key: string };

type ShopState = {
  items: CartItem[];
  resolved: ResolvedCartItem[];
  count: number;
  favorites: string[];
  coupon: string | null;
  addItem: (item: CartItem) => void;
  updateItem: (key: string, patch: Partial<CartItem>) => void;
  removeItem: (key: string) => void;
  clear: () => void;
  toggleFavorite: (slug: string) => void;
  isFavorite: (slug: string) => boolean;
  setCoupon: (code: string | null) => void;
};

const ShopContext = createContext<ShopState | null>(null);
const CART_KEY = "mgc-europe-cart-v1";
const FAV_KEY = "mgc-europe-favorites-v1";
const COUPON_KEY = "mgc-europe-coupon-v1";

export const itemKey = (i: Pick<CartItem, "slug" | "color" | "size">) => `${i.slug}|${i.color}|${i.size}`;

export function parseSavedCart(value: unknown): CartItem[] {
 return Array.isArray(value) ? normalizeCart(value) : [];
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [coupon, setCouponState] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      setItems(parseSavedCart(JSON.parse(localStorage.getItem(CART_KEY) ?? "[]")));
      const savedFavorites: unknown = JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]");
      setFavorites(Array.isArray(savedFavorites) ? [...new Set(savedFavorites.filter((slug: unknown): slug is string => typeof slug === "string" && !!getProduct(slug)))] : []);
      setCouponState(findCoupon(localStorage.getItem(COUPON_KEY) ?? "")?.code ?? null);
    } catch {
      /* ignore corrupted storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
    if (coupon) localStorage.setItem(COUPON_KEY, coupon);
    else localStorage.removeItem(COUPON_KEY);
    } catch {
      // The shop continues in memory when browser storage is unavailable or full.
    }
  }, [items, favorites, coupon, loaded]);

  const addItem = useCallback((item: CartItem) => {
    setItems((prev) => {
      const key = itemKey(item);
      const existing = prev.find((p) => itemKey(p) === key);
      if (existing) return normalizeCart(prev.map((p) => (itemKey(p) === key ? { ...p, quantity: p.quantity + item.quantity } : p)));
      return normalizeCart([...prev, item]);
    });
  }, []);

  const updateItem = useCallback((key: string, patch: Partial<CartItem>) => {
    setItems((prev) => {
      const updated = prev.map((p) => (itemKey(p) === key ? { ...p, ...patch } : p));
      // merge duplicates created by a variant change
      const merged: CartItem[] = [];
      for (const it of updated) {
        const m = merged.find((x) => itemKey(x) === itemKey(it));
        if (m) m.quantity += it.quantity;
        else merged.push({ ...it });
      }
      return normalizeCart(merged.filter((i) => i.quantity > 0));
    });
  }, []);

  const removeItem = useCallback((key: string) => setItems((prev) => prev.filter((p) => itemKey(p) !== key)), []);
  const clear = useCallback(() => setItems([]), []);
  const toggleFavorite = useCallback(
    (slug: string) => setFavorites((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug])),
    [],
  );

  const resolved = useMemo(
    () =>
      items.flatMap((i) => {
        const product = getProduct(i.slug);
        if (!product) return [];
        const size = product.sizes.find((s) => s.label === i.size);
        const color = product.colors.find((c) => c.name === i.color);
        return [
          {
            ...i,
            product,
            unitPrice: sizePrice(product, size),
            image: color?.image ?? product.images[0] ?? "",
            key: itemKey(i),
          },
        ];
      }),
    [items],
  );

  const value: ShopState = {
    items,
    resolved,
    count: items.reduce((n, i) => n + i.quantity, 0),
    favorites,
    coupon,
    addItem,
    updateItem,
    removeItem,
    clear,
    toggleFavorite,
    isFavorite: (slug) => favorites.includes(slug),
    setCoupon: setCouponState,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
