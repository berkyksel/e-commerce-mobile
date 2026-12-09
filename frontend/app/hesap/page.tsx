import Link from "next/link";

const accountFeatures = [
  {
    title: "Siparişlerim",
    description: "Sipariş geçmişi ve kargo takibi üyelik özelliğiyle birlikte sunulacak."
  },
  {
    title: "Adreslerim",
    description: "Teslimat adresini siparişini tamamlarken kolayca ekleyebilirsin."
  }
];

export default function AccountPage() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">Hesabım</p>
      <h1 className="mt-2 font-serif text-4xl md:text-5xl">Merhaba, hoş geldin.</h1>

      <div className="mt-8 grid overflow-hidden rounded-3xl bg-ink text-cream md:grid-cols-[1fr_280px]">
        <div className="p-7 md:p-10">
          <span className="inline-flex rounded-full border border-white/20 px-3 py-1 text-xs text-white/75">Misafir alışverişi</span>
          <h2 className="mt-5 max-w-lg font-serif text-3xl leading-tight md:text-4xl">Güzel tatlar keşfetmeye hazır mısın?</h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">
            Şimdilik hesabına giriş yapmadan alışveriş yapabilirsin. Siparişini tamamlarken teslimat bilgilerini girmen yeterli.
          </p>
          <Link href="/urunler" className="mt-6 inline-flex rounded-full bg-cream px-5 py-3 text-sm font-medium text-ink transition hover:bg-white">
            Ürünleri keşfet
          </Link>
        </div>
        <div className="hidden items-center justify-center bg-white/[0.04] p-8 md:flex">
          <div className="flex h-40 w-40 items-center justify-center rounded-full border border-white/15">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-olive font-serif text-3xl text-white">
              K<span className="mx-1 text-clay">&</span>T
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="font-serif text-2xl">Hesap bilgileri</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {accountFeatures.map((feature) => (
            <article key={feature.title} className="rounded-2xl border border-ink/10 bg-white/60 p-5">
              <h3 className="font-medium">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/60">{feature.description}</p>
              <span className="mt-4 inline-block rounded-full bg-olive/10 px-3 py-1 text-xs text-olive">Yakında</span>
            </article>
          ))}
          <Link href="/sepet" className="group rounded-2xl border border-ink/10 bg-white/60 p-5 transition hover:border-olive/40 hover:bg-white">
            <h3 className="font-medium">Sepetim</h3>
            <p className="mt-2 text-sm leading-6 text-ink/60">Alışverişine kaldığın yerden devam et.</p>
            <span className="mt-4 inline-block text-sm font-medium text-clay group-hover:underline">Sepete git <span aria-hidden="true">→</span></span>
          </Link>
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl bg-olive/10 p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-medium">Yeni lezzetler seni bekliyor</h2>
          <p className="mt-1 text-sm text-ink/60">Özenle seçilmiş baharat ve bitki çaylarına göz at.</p>
        </div>
        <Link href="/urunler" className="shrink-0 text-sm font-medium text-olive underline underline-offset-4">Alışverişe başla</Link>
      </div>
    </section>
  );
}
