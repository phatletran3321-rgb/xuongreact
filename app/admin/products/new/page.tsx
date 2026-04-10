import React from "react";
import ProductForm from "../components/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <div className="admin-header-flex">
        <h1 className="admin-title">Thêm Mới Sản Phẩm</h1>
      </div>
      <ProductForm />
    </div>
  );
}
