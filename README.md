# Kök & Tane — Baharat mağazası

Türkçe web mağazası, Expo mobil uygulaması ve ortak TypeScript paketlerinden oluşan pnpm/Turborepo monoreposu.

## Gereksinimler

- Node.js 22.13+ veya 24.3+ (Expo SDK 58 gereksinimi)
- pnpm 10
- PostgreSQL 17 (yerel geliştirme için Docker Desktop kullanılabilir)

## Yerel geliştirme

PowerShell'de depo kökünde:

```powershell
pnpm install
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env.local
Copy-Item mobile\.env.example mobile\.env
docker compose up -d postgres
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Web mağazası `http://localhost:3000`, API `http://localhost:4000` adresindedir. API kontrolü: `http://localhost:4000/health`.

Mobil uygulama için ayrı bir terminalde `pnpm dev:mobile` çalıştırın. `mobile/.env` içindeki API adresini telefonunuzun erişebileceği bilgisayar IP adresiyle değiştirin. Android emülatöründe API adresi çoğunlukla `http://10.0.2.2:4000` olur.

## Klasörler

- `frontend/`: Next.js App Router, Tailwind CSS ile mağaza, ürün, sepet ve sipariş formu.
- `mobile/`: Expo Router ile keşfet, kategoriler, ürün, sepet ve hesap ekranları.
- `backend/`: Fastify API, Prisma şeması ve örnek ürün seed'i.
- `packages/shared/`: Ortak veri tipleri, doğrulama şemaları ve fiyat/sepet yardımcıları.
- `packages/api-client/`: Web ve mobil uygulamanın kullandığı doğrulamalı API istemcisi.

## Kapsam notları

Örnek ürünleri eklemek için `pnpm db:seed` çalıştırın. Sipariş API'si stok kontrolünü transaction içinde yapar ve siparişi `PENDING` kaydeder. Bu başlangıç sürümünde giriş/üyelik, ödeme alma, sipariş geçmişi ve kargo entegrasyonu etkin değildir; iyzico/PayTR/Stripe anahtarları olmadan ödeme başarılıymış gibi gösterilmez. Üretim ortamına almadan önce sağlayıcı, kimlik doğrulama, gizlilik ve dağıtım ayarlarını ekleyin.

Komutlar: `pnpm dev`, `pnpm build`, `pnpm typecheck`, `pnpm db:migrate`, `pnpm db:seed`.
