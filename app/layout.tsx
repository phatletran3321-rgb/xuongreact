import './globals.css';
import Link from 'next/link';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { SiZalo } from 'react-icons/si';
import Header from '@/components/Header';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <Header />
      
        <main className="container">{children}</main>

        <footer className="main-footer">
          <div className="container footer-grid">
            <div className="footer-col">
              <Link href="/" className="logo footer-logo">
                TRANPHAT <span style={{ background: '#fff', color: '#3060ad', padding: '2px 5px', borderRadius: '3px' }}>STORE</span>
              </Link>
              <p className="company-name">THIẾT BỊ ĐIỆN TỬ THÔNG MINH TRANPHAT STORE</p>

              <div className="contact-info">
                <p><strong>HỒ CHÍ MINH:</strong></p>
                <p>🏠 Địa chỉ: 137 Bình Long, Bình Hưng Hòa A, Q.Bình Tân, TP HCM</p>
                <p>📞 Hotline: 0372399279</p>
                <p>✉️ Email: contact@tranphatstore.vn</p>
              </div>

              <div className="contact-info" style={{ marginTop: '20px' }}>
                <p><strong>TP. Tân An:</strong></p>
                <p>🏠 Địa chỉ: 23-25 Trần Nhật Duật, Phường 3, TP Tân An</p>
                <p>📞 Hotline: 0865130622</p>
              </div>
            </div>

            <div className="footer-col">
              <h3>GIỚI THIỆU</h3>
              <ul>
                <li><Link href="/about">Về chúng tôi</Link></li>
                <li><Link href="#">Lịch sử hình thành</Link></li>
                <li><Link href="#">Đội ngũ chuyên gia</Link></li>
                <li><Link href="#">Hệ thống cửa hàng</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>DỊCH VỤ</h3>
              <ul>
                <li><Link href="#">Tư vấn mua Laptop</Link></li>
                <li><Link href="#">Chính sách bảo hành</Link></li>
                <li><Link href="#">Dịch vụ sửa chữa</Link></li>
                <li><Link href="#">Trả góp 0%</Link></li>
                <li><Link href="#">Thu cũ đổi mới</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>ĐĂNG KÝ NHẬN THÔNG TIN</h3>
              <div className="subscribe-form">
                <input type="email" placeholder="Email *" />
                <button>📩</button>
              </div>
              <h3>TRANPHAT TRÊN MXH</h3>
              <div className="social-icons">
                <Link href="#" className="icon facebook">
                  <FaFacebookF />
                </Link>
                <Link href="#" className="icon instagram">
                  <FaInstagram />
                </Link>
                <Link href="#" className="icon zalo">
                  <SiZalo />
                </Link>
              </div> 
            </div> 
          </div>

          <div className="footer-bottom">
            <p>© Tran Phat Store 2009-2026. All Rights Reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}