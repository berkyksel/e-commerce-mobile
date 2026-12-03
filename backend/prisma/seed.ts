import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = [
  { name: "Baharatlar", slug: "baharatlar" },
  { name: "Bitki Çayları", slug: "bitki-caylari" },
  { name: "Özel Karışımlar", slug: "ozel-karisimlar" }
];

const products = [
  {
    slug: "isot-biberi",
    name: "Urfa İsot Biberi",
    description: "Güneşte olgunlaşan biberlerden, derin aromalı ve dengeli acılıkta geleneksel Urfa isotu.",
    price: 119,
    compareAtPrice: 149,
    imageUrl: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85",
    weight: "100 g",
    stock: 80,
    featured: true,
    category: "baharatlar"
  },
  {
    slug: "zerdecal-tozu",
    name: "Öğütülmüş Zerdeçal",
    description: "Canlı rengi ve sıcak aromasıyla özenle öğütülmüş, katkısız zerdeçal.",
    price: 89,
    compareAtPrice: null,
    imageUrl: "https://images.unsplash.com/photo-1615485500704-8e990f9900f4?auto=format&fit=crop&w=900&q=85",
    weight: "100 g",
    stock: 65,
    featured: true,
    category: "baharatlar"
  },
  {
    slug: "sumak",
    name: "Ekşi Sumak",
    description: "Salatalara ve mezelerinize ferah, meyvemsi bir ekşilik katan doğal sumak.",
    price: 99,
    compareAtPrice: null,
    imageUrl: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=900&q=85",
    weight: "100 g",
    stock: 52,
    featured: true,
    category: "baharatlar"
  },
  {
    slug: "tarçın-cubuk",
    name: "Seylan Tarçını",
    description: "Tatlı ve içeceklerinize nazik, odunsu bir aroma katan seçilmiş tarçın çubukları.",
    price: 139,
    compareAtPrice: null,
    imageUrl: "https://images.unsplash.com/photo-1603905179139-dce0f385eed0?auto=format&fit=crop&w=900&q=85",
    weight: "50 g",
    stock: 37,
    featured: false,
    category: "baharatlar"
  },
  {
    slug: "ada-cayi",
    name: "Dağ Adaçayı",
    description: "Doğal yöntemlerle kurutulmuş, mis kokulu adaçayı yaprakları.",
    price: 109,
    compareAtPrice: null,
    imageUrl: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=900&q=85",
    weight: "40 g",
    stock: 45,
    featured: true,
    category: "bitki-caylari"
  },
  {
    slug: "osmanli-baharat-karisimi",
    name: "Osmanlı Baharat Karışımı",
    description: "Geleneksel tariflerden ilham alan, yemeklere sıcak ve katmanlı aroma katan özel karışım.",
    price: 129,
    compareAtPrice: 159,
    imageUrl: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=900&q=85",
    weight: "100 g",
    stock: 30,
    featured: true,
    category: "ozel-karisimlar"
  }
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name },
      create: category
    });
  }

  for (const product of products) {
    const { category: categorySlug, ...data } = product;
    const category = await prisma.category.findUniqueOrThrow({ where: { slug: categorySlug } });
    await prisma.product.upsert({
      where: { slug: data.slug },
      update: { ...data, categoryId: category.id },
      create: { ...data, categoryId: category.id }
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    process.exitCode = 1;
  });
