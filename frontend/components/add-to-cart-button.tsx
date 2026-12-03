"use client";

import { useState } from "react";
import type { Product } from "@baharat/shared";
import { useCart } from "@/components/cart-provider";

export function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      disabled={product.stock < 1}
      onClick={() => {
        add(product);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1800);
      }}
      className="mt-6 w-full rounded-full bg-ink px-6 py-4 text-sm font-medium text-white transition hover:bg-olive disabled:cursor-not-allowed disabled:opacity-40"
    >
      {product.stock < 1 ? "Stokta yok" : added ? "Sepete eklendi ✓" : "Sepete ekle"}
    </button>
  );
}
