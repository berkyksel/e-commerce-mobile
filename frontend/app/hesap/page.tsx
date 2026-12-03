import Link from "next/link";

export default function AccountPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 md:px-8">
      <p className="text-xs uppercase tracking-[0.2em] text-olive">Hesabım</p>
      <h1 className="mt-2 font-serif text-4xl">Merhaba, hoş geldin.</h1>
      <div className="mt-7 rounded-2xl bg-white/70 p-6">
        <p className="font-medium">Üyelik özelliği yakında</p>
        <p className="mt-2 text-sm leading-6 text-ink/60">Bu başlangıç sürümünde kullanıcı girişi ve sipariş geçmişi henüz etkin değil. Ürünleri görüntüleyip misafir olarak sipariş oluşturabilirsin.</p>
        <Link href="/urunler" className="mt-5 inline-block text-sm text-clay underline">Ürünlere göz at</Link>
      </div>
    </section>
  );
}
