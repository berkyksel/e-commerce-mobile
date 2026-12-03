import AsyncStorage from "@react-native-async-storage/async-storage";
import type { CartItem, Product } from "@baharat/shared";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type CartContextValue = {
  items: CartItem[];
  total: number;
  count: number;
  add: (product: Product) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "kok-tane-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(storageKey)
      .then((saved) => {
        if (saved) {
          const parsed = JSON.parse(saved) as CartItem[];
          if (Array.isArray(parsed)) setItems(parsed);
        }
      })
      .catch((error: unknown) => console.error("Sepet bilgisi okunamadı.", error))
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem(storageKey, JSON.stringify(items))
        .catch((error: unknown) => console.error("Sepet bilgisi kaydedilemedi.", error));
    }
  }, [items, loaded]);

  const add = useCallback((product: Product) => setItems((current) => {
    const found = current.find((item) => item.product.id === product.id);
    if (!found) return [...current, { product, quantity: 1 }];
    return current.map((item) => item.product.id === product.id
      ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
      : item);
  }), []);
  const setQuantity = useCallback((productId: string, quantity: number) => setItems((current) => current
    .map((item) => item.product.id === productId
      ? { ...item, quantity: Math.min(quantity, item.product.stock) }
      : item)
    .filter((item) => item.quantity > 0)), []);
  const remove = useCallback((productId: string) => setItems((current) => current.filter((item) => item.product.id !== productId)), []);
  const clear = useCallback(() => setItems([]), []);
  const value = useMemo(() => ({
    items,
    total: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    add,
    setQuantity,
    remove,
    clear
  }), [items, add, setQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart, CartProvider içinde kullanılmalıdır.");
  return context;
}
