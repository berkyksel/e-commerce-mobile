import "dotenv/config";
import cors from "@fastify/cors";
import Fastify from "fastify";
import { createOrderSchema } from "@baharat/shared";
import { Prisma, type Product as DbProduct } from "@prisma/client";
import { z } from "zod";
import { prisma } from "./db.js";

const app = Fastify({ logger: true });
const allowedOrigins = (process.env.WEB_ORIGIN ?? "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim());

class OrderConflict extends Error {}

await app.register(cors, {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error("Origin is not allowed"), false);
  }
});

function serializeProduct(product: DbProduct & { category: { name: string } }) {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    price: Number(product.price),
    compareAtPrice: product.compareAtPrice === null ? null : Number(product.compareAtPrice),
    imageUrl: product.imageUrl,
    category: product.category.name,
    weight: product.weight,
    stock: product.stock,
    featured: product.featured
  };
}

app.get("/health", async () => ({ status: "ok" }));

app.get("/categories", async () => prisma.category.findMany({
  orderBy: { name: "asc" },
  select: { id: true, name: true, slug: true }
}));

app.get("/products", async (request, reply) => {
  const parsedQuery = z.object({
    category: z.string().min(1).optional(),
    featured: z.enum(["true", "false"]).optional()
  }).safeParse(request.query);
  if (!parsedQuery.success) {
    return reply.code(400).send({ error: "Ürün filtreleri geçersiz." });
  }
  const query = parsedQuery.data;
  const products = await prisma.product.findMany({
    where: {
      ...(query.category ? { category: { slug: query.category } } : {}),
      ...(query.featured ? { featured: query.featured === "true" } : {})
    },
    include: { category: { select: { name: true } } },
    orderBy: [{ featured: "desc" }, { name: "asc" }]
  });
  return products.map(serializeProduct);
});

app.get<{ Params: { slug: string } }>("/products/:slug", async (request, reply) => {
  const product = await prisma.product.findUnique({
    where: { slug: request.params.slug },
    include: { category: { select: { name: true } } }
  });
  if (!product) {
    return reply.code(404).send({ error: "Ürün bulunamadı." });
  }
  return serializeProduct(product);
});

app.post("/orders", async (request, reply) => {
  const parsed = createOrderSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply.code(400).send({
      error: "Sipariş bilgileri geçersiz.",
      details: parsed.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message
      }))
    });
  }

  const input = parsed.data;
  const quantities = new Map<string, number>();
  for (const item of input.items) {
    quantities.set(item.productId, (quantities.get(item.productId) ?? 0) + item.quantity);
  }

  try {
    const order = await prisma.$transaction(async (transaction) => {
      const products = await transaction.product.findMany({
        where: { id: { in: [...quantities.keys()] } }
      });
      if (products.length !== quantities.size) {
        throw new OrderConflict("Ürünlerden biri artık mevcut değil.");
      }

      let total = new Prisma.Decimal(0);
      const orderItems = products.map((product) => {
        const quantity = quantities.get(product.id)!;
        if (product.stock < quantity) {
          throw new OrderConflict(`${product.name} için yeterli stok bulunmuyor.`);
        }
        total = total.add(product.price.mul(quantity));
        return { productId: product.id, quantity, unitPrice: product.price };
      });

      for (const item of orderItems) {
        const result = await transaction.product.updateMany({
          where: { id: item.productId, stock: { gte: item.quantity } },
          data: { stock: { decrement: item.quantity } }
        });
        if (result.count !== 1) {
          throw new OrderConflict("Stok sipariş sırasında değişti. Lütfen tekrar deneyin.");
        }
      }

      return transaction.order.create({
        data: {
          customerName: input.customerName,
          email: input.email,
          phone: input.phone,
          address: input.address,
          total,
          items: { create: orderItems }
        },
        select: { id: true, status: true }
      });
    });

    return reply.code(201).send(order);
  } catch (error) {
    if (error instanceof OrderConflict) {
      return reply.code(409).send({ error: error.message });
    }
    throw error;
  }
});

app.setErrorHandler((error, request, reply) => {
  request.log.error(error);
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return reply.code(500).send({ error: "Veritabanı isteği tamamlanamadı." });
  }
  return reply.code(500).send({ error: "Beklenmeyen bir sunucu hatası oluştu." });
});

const port = Number(process.env.PORT ?? 4000);
const host = process.env.HOST ?? "0.0.0.0";

try {
  await app.listen({ port, host });
} catch (error) {
  app.log.error(error);
  process.exitCode = 1;
}

const close = async () => {
  await app.close();
  await prisma.$disconnect();
};

process.once("SIGINT", () => void close());
process.once("SIGTERM", () => void close());
