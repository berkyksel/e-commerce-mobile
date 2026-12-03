"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";

export function SiteHeader() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="font-serif text-2xl font-semibold tracking-tight text-ink">
          Kök <span className="text-clay">&</span> Tane
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-ink/75 md:flex">
          <Link className="transition hover:text-clay" href="/urunler">Ürünler</Link>
          <Link className="transition hover:text-clay" href="/urunler?category=bitki-caylari">Bitki çayları</Link>
          <a className="transition hover:text-clay" href="/#hikayemiz">Hikâyemiz</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/hesap" aria-label="Hesabım" className="hidden rounded-full px-3 py-2 text-sm text-ink/75 hover:bg-olive/10 sm:block">
            Hesabım
          </Link>
          <Link href="/sepet" className="relative rounded-full border border-ink/15 px-4 py-2 text-sm font-medium hover:border-ink/40">
            Sepet
            {count > 0 && <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-clay px-1 text-[11px] text-white">{count}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}
