import React from 'react';
import Link from 'next/link';
import { featuredNews, latestNews, trendingNews } from '../../data/news';
export default function NewsPage() {
  return (
    <div className="news-page-container">
      <div className="news-page-header">
        <h1>TIN TỨC CÔNG NGHỆ</h1>
        <p>Cập nhật những xu hướng, đánh giá và thủ thuật công nghệ mới nhất 24/7</p>
        <div className="news-header-divider"></div>
      </div>
      <div className="news-layout">
        <main className="news-main-content">
          <section className="featured-news-section">
            <Link href={`/news/${featuredNews.id}`} className="featured-news-card">
              <div className="featured-image-wrapper">
                <img src={featuredNews.image} alt={featuredNews.title} />
                <span className="news-category-badge">{featuredNews.category}</span>
              </div>
              <div className="featured-info">
                <h2>{featuredNews.title}</h2>
                <div className="news-meta">
                  <span>✍️ {featuredNews.author}</span>
                  <span>🗓️ {featuredNews.date}</span>
                </div>
                <p className="news-excerpt">{featuredNews.excerpt}</p>
              </div>
            </Link>
          </section>
          <section className="latest-news-section">
            <h3 className="section-title">Tin Mới Nhất</h3>
            <div className="news-grid">
              {latestNews.map(news => (
                <Link key={news.id} href={`/news/${news.id}`} className="news-card">
                  <div className="news-image-wrapper">
                    <img src={news.image} alt={news.title} />
                    <span className="news-category-badge">{news.category}</span>
                  </div>
                  <div className="news-info">
                    <h4>{news.title}</h4>
                    <div className="news-meta">
                      <span>🗓️ {news.date}</span>
                    </div>
                    <p className="news-excerpt-small">{news.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </main>

        <aside className="news-sidebar">
          <div className="sidebar-widget">
            <h3 className="widget-title">🔥 Xem Nhiều Nhất</h3>
            <div className="trending-list">
              {trendingNews.map((news, index) => (
                <Link key={news.id} href={`/news/${news.id}`} className="trending-item">
                  <span className="trending-rank">{index + 1}</span>
                  <div className="trending-info">
                    <h4>{news.title}</h4>
                    <div className="news-meta">
                      <span>👀 {news.views.toLocaleString('vi-VN')} lượt xem</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="sidebar-widget banner-widget">
            <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80" alt="Banner quảng cáo" />
            <div className="banner-overlay">
              <h4>SALE SỐC CUỐI TUẦN</h4>
              <p>Giảm đến 50% Phụ Kiện</p>
              <button>XEM NGAY</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
