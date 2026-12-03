import { createOrderSchema, productSchema, type CreateOrderInput, type Product } from "@baharat/shared";

const apiBaseUrl = (baseUrl?: string) => (baseUrl ?? "http://localhost:4000").replace(/\/$/, "");

export class ApiRequestError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = "ApiRequestError";
  }
}

async function request<T>(path: string, init?: RequestInit, baseUrl?: string): Promise<T> {
  const response = await fetch(`${apiBaseUrl(baseUrl)}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers
    }
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null) as { error?: string } | null;
    throw new ApiRequestError(body?.error ?? `API isteği başarısız oldu (${response.status}).`, response.status);
  }

  return response.json() as Promise<T>;
}

export async function getProducts(baseUrl?: string): Promise<Product[]> {
  const data = await request<unknown>("/products", undefined, baseUrl);
  return productSchema.array().parse(data);
}

export async function getProduct(slug: string, baseUrl?: string): Promise<Product> {
  const data = await request<unknown>(`/products/${encodeURIComponent(slug)}`, undefined, baseUrl);
  return productSchema.parse(data);
}

export async function createOrder(input: CreateOrderInput, baseUrl?: string) {
  const payload = createOrderSchema.parse(input);
  return request<{ id: string; status: string }>("/orders", {
    method: "POST",
    body: JSON.stringify(payload)
  }, baseUrl);
}
