import type { Metadata } from "next";
import { CartProvider } from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Kök & Tane | İyi baharatın izinde",
    template: "%s | Kök & Tane"
  },
  description: "Özenle seçilmiş baharatlar, bitki çayları ve mutfağınıza ilham veren özel karışımlar."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>
        <CartProvider>
          <div className="bg-ink px-4 py-2 text-center text-xs tracking-wide text-white">
            750 TL ve üzeri siparişlerde kargo bizden
          </div>
          <SiteHeader />
          <main>{children}</main>
          <footer className="mt-24 bg-ink px-6 py-12 text-cream">
            <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-serif text-3xl">Kök & Tane</p>
                <p className="mt-2 text-sm text-white/65">Her tanesinde bir hikâye, her sofrada bir iz.</p>
              </div>
              <p className="text-sm text-white/55">© {new Date().getFullYear()} Kök & Tane. Afiyetle.</p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
