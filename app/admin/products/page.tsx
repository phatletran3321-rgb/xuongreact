"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Product } from "@/data/products";
import { productService } from "@/app/services/productService";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await productService.getAll();
      setProducts(data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Bạn có chắc chắn muốn xóa sản phẩm này không?")) return;
    
    try {
      const res = await productService.delete(id);
      if (res.ok) {
        setProducts(products.filter((p) => p.id !== id));
      } else {
        alert("Xóa thất bại!");
      }
    } catch (error) {
      console.error("Lỗi khi xóa:", error);
      alert("Xóa thất bại do lỗi mạng.");
    }
  };

  return (
    <div className="admin-card">
      <div className="admin-header-flex">
        <h1 className="admin-title">Quản lý Sản phẩm</h1>
        <Link 
          href="/admin/products/new"
          className="btn-primary"
        >
          + Thêm Mới
        </Link>
      </div>

      {loading ? (
        <div style={{ padding: "40px", textAlign: "center", color: "#666" }}>Đang tải dữ liệu...</div>
      ) : products.length === 0 ? (
        <div style={{ padding: "40px", textAlign: "center", color: "#666" }}>Chưa có sản phẩm nào.</div>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên Sản phẩm</th>
                <th>Giá</th>
                <th>Danh mục</th>
                <th style={{ textAlign: "right" }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>#{product.id}</td>
                  <td>
                    <div className="admin-flex-cell">
                      {product.image && (product.image.startsWith('http') || product.image.startsWith('/')) && (
                        <img src={product.image} alt={product.name} className="admin-table-img" />
                      )}
                      <span style={{ fontWeight: 500 }}>{product.name}</span>
                    </div>
                  </td>
                  <td style={{ fontWeight: "bold", color: "#d0021c" }}>
                    {product.price.toLocaleString()}đ
                  </td>
                  <td>
                    <span className="badge-category">
                      {product.category}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <Link 
                      href={`/admin/products/edit/${product.id}`}
                      className="btn-edit"
                    >
                      Sửa
                    </Link>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="btn-delete"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
