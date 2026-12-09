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
        <nav className="hidden flex-1 items-center justify-center gap-8 text-sm text-ink/75 lg:flex">
          <Link className="transition hover:text-clay" href="/">Ana sayfa</Link>
          <Link className="transition hover:text-clay" href="/urunler">Ürünler</Link>
          <Link className="transition hover:text-clay" href="/urunler?category=bitki-caylari">Bitki çayları</Link>
          <a className="transition hover:text-clay" href="/#hikayemiz">Hikâyemiz</a>
        </nav>
        <div className="order-last flex w-full items-center gap-3 md:order-none md:w-auto">
          <form action="/urunler" method="get" role="search" aria-label="Ürün ara" className="flex min-w-0 flex-1 items-center rounded-full border border-ink/15 bg-white/70 pl-4 pr-1 focus-within:border-olive md:w-52 md:flex-none">
            <input
              type="search"
              name="q"
              placeholder="Ürün ara"
              aria-label="Ürün ara"
              className="w-full min-w-0 bg-transparent py-2 text-sm text-ink outline-none placeholder:text-ink/45"
            />
            <button type="submit" aria-label="Ara" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/60 transition hover:bg-olive/10 hover:text-ink">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <circle cx="8.75" cy="8.75" r="5.75" stroke="currentColor" strokeWidth="1.5" />
                <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </form>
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
