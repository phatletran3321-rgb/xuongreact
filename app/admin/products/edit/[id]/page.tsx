"use client";

import React, { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import ProductForm from "../../components/ProductForm";
import { Product } from "@/data/products";
import { productService } from "@/app/services/productService";

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getById(id)
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        alert("Không tìm thấy sản phẩm hoặc có lỗi xảy ra!");
        router.push("/admin/products");
        setLoading(false);
      });
  }, [id, router]);

  if (loading) {
    return <div style={{ padding: "40px", textAlign: "center", color: "#666" }}>Đang tải dữ liệu...</div>;
  }

  return (
    <div>
      <div className="admin-header-flex">
        <h1 className="admin-title">Cập Nhật Sản Phẩm #{id}</h1>
      </div>
      {product && <ProductForm initialData={product} />}
    </div>
  );
}
