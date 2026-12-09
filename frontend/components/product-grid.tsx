import type { Product } from "@baharat/shared";
import { ProductCard } from "@/components/product-card";

export function ProductGrid({ products, emptyMessage = "Bu kategoride henüz ürün bulunmuyor." }: { products: Product[]; emptyMessage?: string }) {
  if (products.length === 0) {
    return <p className="rounded-2xl bg-white/70 p-8 text-center text-ink/65">{emptyMessage}</p>;
  }
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}
