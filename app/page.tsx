import ProductsList from "@/components/ProductsList";
import Banner from "@/components/Banner";
import { productsData } from "@/data/products";
import Link from "next/link";
export default function Home() {
  const categories = Array.from(new Set(productsData.map(p => p.category)));
  const promoProducts = productsData.filter(p => p.originalPrice).slice(0, 5);
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + '₫';
  };
  return (
    <div className="container ecommerce-layout">
      <aside className="home-sidebar">
        <div className="sidebar-block">
          <div className="sidebar-header">DANH MỤC SẢN PHẨM</div>
          <ul className="sidebar-cat-list">
            {categories.map(cat => (
              <li key={cat}>
                <Link href={`/category/${cat.toLowerCase()}`}>
                   <span className="cat-icon">✔</span> {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="sidebar-block">
          <div className="sidebar-header">SẢN PHẨM KHUYẾN MÃI</div>
          <div className="promo-list">
            {promoProducts.map(product => (
              <Link key={product.id} href={`/product/${product.id}`} className="promo-item">
                <div className="promo-img">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="promo-info">
                  <h4>{product.name}</h4>
                  {product.originalPrice && (
                    <span className="promo-old">{formatPrice(product.originalPrice)}</span>
                  )}
                  <br />
                  <span className="promo-price">{formatPrice(product.price)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="sidebar-banner" style={{ marginTop: '20px', position: 'sticky', top: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <img 
            src="https://phongvu.vn/cong-nghe/wp-content/uploads/2024/01/black-out-sale-doc.jpg" 
            alt="Apple Watch Sale" 
            style={{ width: '100%', display: 'block', borderRadius: '6px', border: '1px solid #eaeaea' }} 
          />
          <img 
            src="https://img.pikbest.com/origin/08/98/39/96IpIkbEsT5XJ.jpg!f305cw" 
            alt="Sony Headphones Sale" 
            style={{ width: '100%', display: 'block', borderRadius: '6px', border: '1px solid #eaeaea' }} 
          />
          <img 
            src="https://img.pikbest.com/templates/20250723/banner-banner-promotion-modern-technology-with-attractive-offers-for-laptop-phone_11802985.jpg!f305cw" 
            alt="Smartphone Promo" 
            style={{ width: '100%', display: 'block', borderRadius: '6px', border: '1px solid #eaeaea' }} 
          />
        </div>
      </aside>
      <main className="home-main">
        <Banner />
        <ProductsList data={productsData} />
      </main>
    </div>
  );
}