"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createOrder } from "@baharat/api-client";
import { formatPrice } from "@baharat/shared";
import { useCart } from "@/components/cart-provider";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clear } = useCart();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const data = new FormData(event.currentTarget);
    try {
      const order = await createOrder({
        customerName: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("phone") ?? ""),
        address: String(data.get("address") ?? ""),
        items: items.map(({ product, quantity }) => ({ productId: product.id, quantity }))
      }, process.env.NEXT_PUBLIC_API_URL);
      clear();
      router.push(`/odeme/basarili?id=${encodeURIComponent(order.id)}`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Sipariş oluşturulamadı. Lütfen tekrar deneyin.");
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return <section className="mx-auto max-w-2xl px-5 py-20 text-center"><h1 className="font-serif text-3xl">Sepetinde ürün yok.</h1><Link href="/urunler" className="mt-5 inline-block text-clay underline">Alışverişe dön</Link></section>;
  }

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-olive">Son bir adım</p>
      <h1 className="mt-2 font-serif text-4xl">Teslimat bilgileri</h1>
      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_330px]">
        <form onSubmit={submit} className="space-y-5">
          <Field label="Ad soyad" name="name" autoComplete="name" required minLength={2} />
          <Field label="E-posta" name="email" type="email" autoComplete="email" required />
          <Field label="Telefon" name="phone" type="tel" autoComplete="tel" required minLength={10} />
          <label className="block text-sm font-medium">Teslimat adresi<textarea name="address" required minLength={8} rows={4} className="mt-2 w-full resize-y rounded-xl border border-ink/15 bg-white/70 px-4 py-3 font-normal outline-none focus:border-olive" /></label>
          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
          <button type="submit" disabled={submitting} className="w-full rounded-full bg-ink px-5 py-4 text-sm font-medium text-white hover:bg-olive disabled:opacity-50">{submitting ? "Sipariş oluşturuluyor…" : "Siparişi oluştur"}</button>
          <p className="text-xs leading-5 text-ink/50">Bu sürüm ödeme sağlayıcısına bağlı değildir. Siparişiniz ödeme alınmadan beklemede oluşturulur.</p>
        </form>
        <aside className="h-fit rounded-2xl bg-white/70 p-6">
          <h2 className="font-serif text-xl">Sipariş özeti</h2>
          {items.map(({ product, quantity }) => <div key={product.id} className="mt-4 flex justify-between gap-4 text-sm"><span>{product.name} × {quantity}</span><span className="shrink-0">{formatPrice(product.price * quantity)}</span></div>)}
          <div className="my-5 border-t border-ink/10" />
          <div className="flex justify-between font-semibold"><span>Toplam</span><span>{formatPrice(total)}</span></div>
        </aside>
      </div>
    </section>
  );
}

function Field({ label, name, ...props }: { label: string; name: string; type?: string; autoComplete?: string; required?: boolean; minLength?: number }) {
  return <label className="block text-sm font-medium">{label}<input name={name} {...props} className="mt-2 w-full rounded-xl border border-ink/15 bg-white/70 px-4 py-3 font-normal outline-none focus:border-olive" /></label>;
}
