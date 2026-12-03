import Link from "next/link";

export default async function OrderSuccessPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-olive/10 text-2xl text-olive">✓</div>
      <p className="mt-6 text-xs uppercase tracking-[0.2em] text-olive">Sipariş alındı</p>
      <h1 className="mt-2 font-serif text-4xl">Güzel günlerde kullan.</h1>
      <p className="mt-4 text-ink/65">Siparişin ödeme alınmadan beklemede oluşturuldu. Ödeme adımı için mağaza yöneticisiyle iletişime geç.</p>
      {id && <p className="mt-4 break-all text-xs text-ink/45">Sipariş numarası: {id}</p>}
      <Link href="/urunler" className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-sm text-white">Alışverişe devam et</Link>
    </section>
  );
}
