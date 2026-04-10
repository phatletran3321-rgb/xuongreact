import React from 'react';
import Banner from '@/components/Banner';

export default function AboutPage() {
  return (
    <div>
      <Banner />
      <div className="about-container">
        <section className="about-hero">
          <h1>Giới thiệu về TranPhat Store</h1>
          <p className="about-slogan">
            &quot;Sản phẩm uy tín số 1 Việt Nam - Đồng hành cùng công nghệ&quot;
          </p>
        </section>

        <section className="about-section">
          <h2>🌟 Câu chuyện của chúng tôi</h2>
          <p>
            Được thành lập với sứ mệnh mang đến những thiết bị công nghệ đỉnh cao, 
            <strong> TranPhat Store</strong> tự hào là địa chỉ tin cậy chuyên cung cấp các dòng 
            Laptop, Điện thoại và Phụ kiện chính hãng. Chúng tôi không chỉ bán sản phẩm, 
            chúng tôi trao gửi giải pháp công nghệ tối ưu cho cuộc sống của bạn.
          </p>
        </section>

        <section className="about-section">
          <h2>💎 Cam kết chất lượng</h2>
          <ul className="about-list">
            <li>Sản phẩm chính hãng 100%, nguồn gốc rõ ràng.</li>
            <li>Chế độ bảo hành tận tâm, nhanh chóng.</li>
            <li>Giá cả cạnh tranh nhất thị trường.</li>
            <li>Đội ngũ kỹ thuật viên giàu kinh nghiệm, hỗ trợ 24/7.</li>
          </ul>
        </section>

        <section className="about-section contact-card">
          <h2>📞 Thông tin liên hệ</h2>
          <p>📍 <strong>Địa chỉ:</strong> Khu vực công nghệ, TP. Hồ Chí Minh</p>
          <p>📞 <strong>Hotline:</strong> 1900 xxxx (8:00 - 21:00)</p>
          <p>✉️ <strong>Email:</strong> contact@tranphatstore.com</p>
        </section>
      </div>
    </div>
  );
}