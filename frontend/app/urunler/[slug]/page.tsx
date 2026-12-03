import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ApiRequestError, getProduct } from "@baharat/api-client";
import { formatPrice, type Product } from "@baharat/shared";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ApiError } from "@/components/api-error";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const product = await getProduct(slug, process.env.NEXT_PUBLIC_API_URL);
    return { title: product.name, description: product.description };
  } catch {
    return { title: "Ürün bulunamadı" };
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let product: Product;
  try {
    product = await getProduct(slug, process.env.NEXT_PUBLIC_API_URL);
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) notFound();
    return <ApiError message={error instanceof Error ? error.message : "Ürün yüklenemedi."} />;
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-2 md:gap-16 md:px-8 md:py-16">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#e8e4d8]">
        <Image src={product.imageUrl} alt={product.name} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center">
        <Link href="/urunler" className="mb-8 text-sm text-ink/55 hover:text-ink">← Ürünlere dön</Link>
        <p className="text-xs uppercase tracking-[0.18em] text-olive">{product.category} · {product.weight}</p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">{product.name}</h1>
        <p className="mt-6 leading-7 text-ink/65">{product.description}</p>
        <div className="mt-7 flex items-center gap-3">
          <span className="text-2xl font-semibold">{formatPrice(product.price)}</span>
          {product.compareAtPrice && <span className="text-ink/45 line-through">{formatPrice(product.compareAtPrice)}</span>}
        </div>
        <p className="mt-2 text-sm text-ink/55">{product.stock > 0 ? `Stokta · ${product.stock} adet` : "Şu anda stokta yok"}</p>
        <AddToCartButton product={product} />
        <div className="mt-8 border-t border-ink/10 pt-5 text-sm leading-6 text-ink/55">
          <p>✓ Özenle seçilmiş içerik</p><p>✓ Tazeliği koruyan ambalaj</p><p>✓ 750 TL üzeri ücretsiz kargo</p>
        </div>
      </div>
    </section>
  );
}
