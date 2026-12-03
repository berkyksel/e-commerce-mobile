"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@baharat/shared";
import { useCart } from "@/components/cart-provider";

export default function CartPage() {
  const { items, total, setQuantity, remove } = useCart();

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-olive">Alışveriş çantan</p>
      <h1 className="mt-2 font-serif text-4xl">Sepetin</h1>
      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl bg-white/60 px-6 py-16 text-center">
          <p className="font-serif text-2xl">Sepetin şimdilik boş.</p>
          <p className="mt-2 text-sm text-ink/60">Biraz güzel koku, biraz renk eklemeye ne dersin?</p>
          <Link href="/urunler" className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm text-white">Ürünleri keşfet</Link>
        </div>
      ) : (
        <div className="mt-9 grid gap-8 md:grid-cols-[1fr_330px]">
          <div className="divide-y divide-ink/10">
            {items.map(({ product, quantity }) => (
              <article key={product.id} className="flex gap-4 py-5 first:pt-0">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#e8e4d8]">
                  <Image src={product.imageUrl} alt={product.name} fill sizes="96px" className="object-cover" />
                </div>
                <div className="flex flex-1 justify-between gap-3">
                  <div><Link href={`/urunler/${product.slug}`} className="font-medium hover:text-clay">{product.name}</Link><p className="mt-1 text-sm text-ink/55">{product.weight}</p><p className="mt-2 text-sm font-semibold">{formatPrice(product.price)}</p></div>
                  <div className="flex flex-col items-end justify-between">
                    <button type="button" onClick={() => remove(product.id)} className="text-xs text-ink/50 underline">Kaldır</button>
                    <div className="flex items-center rounded-full border border-ink/15">
                      <button type="button" aria-label="Adedi azalt" onClick={() => setQuantity(product.id, quantity - 1)} className="px-3 py-1">−</button>
                      <span className="min-w-6 text-center text-sm">{quantity}</span>
                      <button type="button" aria-label="Adedi artır" onClick={() => setQuantity(product.id, quantity + 1)} className="px-3 py-1" disabled={quantity >= product.stock}>+</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="h-fit rounded-2xl bg-white/70 p-6">
            <h2 className="font-serif text-xl">Sipariş özeti</h2>
            <div className="mt-5 flex justify-between text-sm"><span>Ara toplam</span><span>{formatPrice(total)}</span></div>
            <div className="mt-3 flex justify-between text-sm"><span>Kargo</span><span>{total >= 750 ? "Ücretsiz" : "Ödeme adımında"}</span></div>
            <div className="my-5 border-t border-ink/10" />
            <div className="flex justify-between font-semibold"><span>Ürünler toplamı</span><span>{formatPrice(total)}</span></div>
            <Link href="/odeme" className="mt-6 block rounded-full bg-ink px-5 py-3.5 text-center text-sm font-medium text-white hover:bg-olive">Teslimat bilgilerine geç</Link>
            <p className="mt-3 text-center text-xs text-ink/50">Kargo ücreti sonraki adımda hesaplanır.</p>
          </aside>
        </div>
      )}
    </section>
  );
}
