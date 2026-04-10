"use client"

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaUser, FaShoppingCart, FaSearch, FaPhoneAlt, FaMapMarkerAlt, FaBars } from 'react-icons/fa';

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 120);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className="site-header">
 
      <div className="header-topbar">
        <div className="container topbar-flex">
          <div className="topbar-left">
            <span className="topbar-item">
              <span className="icon-sm" style={{ marginRight: '5px' }}><FaPhoneAlt /></span> Hotline: <a href="tel:0372399279">0372399279</a>
            </span>
            <span className="topbar-item hide-mobile">
              | Email: <a href="mailto:contact@tranphatstore.vn">contact@tranphatstore.vn</a>
            </span>
          </div>
          <div className="topbar-right">
            <Link href="/about" className="topbar-link">Về chúng tôi</Link>
            <Link href="#" className="topbar-link">
              <span className="icon-sm" style={{ marginRight: '5px' }}><FaMapMarkerAlt /></span> Hệ thống cửa hàng
            </Link>
            <Link href="/news" className="topbar-link">Tin công nghệ</Link>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="container header-flex">
          <Link href="/" className="logo-pro">
            <span className="logo-text">TRANPHAT</span>
            <span className="logo-highlight-pro">STORE</span>
          </Link>
                    <div className="search-box-pro">
            <input type="text" placeholder="Bạn cần tìm điện thoại, máy tính, phụ kiện gì hôm nay?" />
            <button className="search-btn-pro"><FaSearch /></button>
          </div>
                    <div className="header-actions-pro">
            <Link href="/login" className="action-item-pro">
              <div className="icon-wrap"><FaUser /></div>
              <div className="text-wrap">
                <span className="title-sm">Đăng nhập / Đăng ký</span>
                <span className="title-lg">Tài khoản</span>
              </div>
            </Link>
            
            <Link href="/cart" className="action-item-pro action-cart">
              <div className="icon-wrap cart-wrap">
                <FaShoppingCart />
                <span className="cart-badge">0</span>
              </div>
              <div className="text-wrap">
                <span className="title-sm">Giỏ hàng</span>
                <span className="title-lg">Của bạn</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
      <div className={`header-nav ${isSticky ? 'sticky-nav' : ''}`}>
        <div className="container nav-flex">
          <nav className="main-nav-pro">
            <Link href="/products" className="nav-link">SẢN PHẨM</Link>
            <Link href="#" className="nav-link">PHỤ KIỆN</Link>
            <Link href="#" className="nav-link">KHUYẾN MÃI</Link>
            <Link href="/news" className="nav-link">TIN CÔNG NGHỆ</Link>
            <Link href="/login" className="nav-link">DỊCH VỤ</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
