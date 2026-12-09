import type { Metadata } from "next";
import { getProducts } from "@baharat/api-client";
import type { Product } from "@baharat/shared";
import { ProductGrid } from "@/components/product-grid";
import { ApiError } from "@/components/api-error";

export const metadata: Metadata = { title: "Tüm ürünler" };
export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const query = q?.trim() ?? "";
  let products: Product[] = [];
  let errorMessage: string | null = null;
  try {
    products = await getProducts(process.env.NEXT_PUBLIC_API_URL);
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : "Bilinmeyen bir bağlantı hatası.";
  }
  if (category) products = products.filter((product) => product.category.toLocaleLowerCase("tr") === (category === "bitki-caylari" ? "bitki çayları" : category));
  if (query) {
    const normalizedQuery = query.toLocaleLowerCase("tr");
    products = products.filter((product) =>
      [product.name, product.description, product.category, product.weight]
        .some((value) => value.toLocaleLowerCase("tr").includes(normalizedQuery))
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-olive">Dükkân</p>
      <div className="mb-9 mt-2 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="font-serif text-4xl md:text-5xl">Özenle seçtiklerimiz</h1><p className="mt-3 text-ink/60">Mutfağına iyi gelecek küçük dokunuşlar.</p></div>
        <nav aria-label="Ürün kategorileri" className="flex gap-2 text-sm">
          <a href="/urunler" className="rounded-full border border-ink/15 px-4 py-2 hover:bg-white">Tümü</a>
          <a href="/urunler?category=bitki-caylari" className="rounded-full border border-ink/15 px-4 py-2 hover:bg-white">Bitki çayları</a>
        </nav>
      </div>
      {errorMessage ? <ApiError message={errorMessage} /> : <ProductGrid products={products} emptyMessage={query ? `“${query}” araması için ürün bulunamadı.` : undefined} />}
    </section>
  );
}
