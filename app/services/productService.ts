// app/services/productService.ts
import { Product } from "@/data/products";
const BASE_URL = "/api/products";
export const productService = {
  getAll: async (): Promise<Product[]> => {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error("Không thể tải danh sách sản phẩm");
    return res.json();
  },
  getById: async (id: string | number): Promise<Product> => {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error("Không thể tải sản phẩm");
    return res.json();
  },
  create: async (data: Partial<Product>) => {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res;
  },
  update: async (id: string | number, data: Partial<Product>) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res;
  },
  delete: async (id: string | number) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });
    return res;
  }
};