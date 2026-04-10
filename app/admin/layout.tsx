import Link from "next/link";
import React from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="ecommerce-layout">
      {/* Sidebar */}
      <aside className="home-sidebar">
        <div className="sidebar-block">
          <h3 className="sidebar-header">Admin Dashboard</h3>
          <ul className="sidebar-cat-list">
            <li>
              <Link href="/admin/products">
                <span className="cat-icon">📦</span> Quản lý Sản phẩm
              </Link>
            </li>
            <li>
              <Link href="/">
                <span className="cat-icon">🏠</span> Trở về Trang chủ
              </Link>
            </li>
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className="home-main">
        {children}
      </main>
    </div>
  );
}
