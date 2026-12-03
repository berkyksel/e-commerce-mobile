"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@baharat/shared";
import { useCart } from "@/components/cart-provider";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <article className="group">
      <Link href={`/urunler/${product.slug}`} className="relative block aspect-[4/4.7] overflow-hidden rounded-2xl bg-[#e8e4d8]">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.compareAtPrice && <span className="absolute left-3 top-3 rounded-full bg-cream px-3 py-1 text-[11px] font-medium text-clay">ÇOK SEVİLEN</span>}
      </Link>
      <div className="flex items-start justify-between gap-2 pt-4">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-olive">{product.category} · {product.weight}</p>
          <Link href={`/urunler/${product.slug}`} className="mt-1 block font-medium hover:text-clay">{product.name}</Link>
          <div className="mt-2 flex items-center gap-2">
            <span className="font-semibold">{formatPrice(product.price)}</span>
            {product.compareAtPrice && <span className="text-sm text-ink/45 line-through">{formatPrice(product.compareAtPrice)}</span>}
          </div>
        </div>
        <button
          type="button"
          aria-label={`${product.name} ürününü sepete ekle`}
          disabled={product.stock < 1}
          onClick={() => add(product)}
          className="mt-5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/20 text-xl transition hover:border-ink hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          +
        </button>
      </div>
    </article>
  );
}
