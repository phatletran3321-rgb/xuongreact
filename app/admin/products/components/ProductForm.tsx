"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/data/products";
import { productService } from "@/app/services/productService";

interface ProductFormProps {
  initialData?: Product;
}

export default function ProductForm({ initialData }: ProductFormProps) {
  const router = useRouter();
  const isEditing = !!initialData;

  const [formData, setFormData] = useState<Partial<Product>>(
    initialData || {
      name: "",
      price: 0,
      description: "",
      image: "",
      category: "",
      rating: 0,
      reviewsCount: 0,
      isNew: false,
    }
  );
  const [loading, setLoading] = useState(false);

  // Fix: explicitly typing the event argument or keeping it generic and using type casting properly
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target;
    // Cast to HTMLInputElement to access 'checked', safely as long as type is checkbox
    const name = target.name;
    const value = target.value;
    const type = target.type;
    const checked = (target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = isEditing && initialData?.id
        ? await productService.update(initialData.id, formData)
        : await productService.create(formData);

      if (res.ok) {
        alert(isEditing ? "Cập nhật thành công!" : "Thêm mới thành công!");
        router.refresh();
        router.push("/admin/products");
      } else {
        alert("Có lỗi xảy ra từ máy chủ.");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối dịch vụ.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-card" style={{ maxWidth: "800px" }}>
      <form onSubmit={handleSubmit} className="admin-form">
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Tên Sản Phẩm:</label>
          <input
            type="text"
            name="name"
            value={formData.name || ""}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </div>
        
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Giá:</label>
          <input
            type="number"
            name="price"
            value={formData.price || 0}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Mô tả:</label>
          <textarea
            name="description"
            value={formData.description || ""}
            onChange={handleChange}
            rows={4}
            style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>URL Hình Ảnh:</label>
          <input
            type="text"
            name="image"
            value={formData.image || ""}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Danh mục:</label>
          <input
            type="text"
            name="category"
            value={formData.category || ""}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </div>

        <div style={{ marginBottom: "15px", display: "flex", alignItems: "center", gap: "10px" }}>
          <input
            type="checkbox"
            name="isNew"
            checked={formData.isNew || false}
            onChange={handleChange}
          />
          <label style={{ fontWeight: "bold" }}>Sản phẩm mới?</label>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit" disabled={loading} className="btn-primary" style={{ padding: "10px 20px", display: "inline-block", textAlign: "center", border: "none", cursor: "pointer", opacity: loading ? 0.7 : 1 }}>
            {loading ? "Đang xử lý..." : isEditing ? "Cập Nhật" : "Thêm Mới"}
          </button>
          <button type="button" onClick={() => router.push("/admin/products")} className="btn-delete" style={{ padding: "10px 20px", display: "inline-block", textAlign: "center", border: "none", cursor: "pointer", background: "#ccc", color: "#333" }}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}