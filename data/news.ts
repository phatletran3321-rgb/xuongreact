export interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  author: string;
  views: number;
}

export const featuredNews: NewsArticle = {
  id: 1,
  title: "Đánh giá chi tiết Samsung Galaxy S24 Ultra: Kỷ nguyên AI trên Smartphone chính thức bắt đầu",
  excerpt: "Galaxy S24 Ultra mang đến hàng loạt tính năng AI như phiên dịch trực tiếp, khoanh vùng tìm kiếm (Circle to Search) và chỉnh sửa ảnh thông minh, tái định nghĩa lại trải nghiệm người dùng di động trong năm 2026.",
  image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80",
  date: "18/03/2026",
  category: "Review",
  author: "TechMag",
  views: 12500
};

export const latestNews: NewsArticle[] = [
  {
    id: 2,
    title: "Apple ra mắt MacBook Air M3: Sức mạnh AI cục bộ, hỗ trợ 2 màn hình",
    excerpt: "Phiên bản mới nhất của MacBook Air giữ nguyên thiết kế nhưng mang lại hiệu năng đồ họa vượt trội cùng khả năng tính toán AI ấn tượng.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    date: "17/03/2026",
    category: "Laptop & PC",
    author: "Trần Phát Store",
    views: 8400
  },
  {
    id: 3,
    title: "Xu hướng Laptop mỏng nhẹ năm nay: Viền siêu mỏng, pin trên 15 tiếng",
    excerpt: "Các hãng sản xuất đang đổ dồn vào việc tối ưu thời lượng pin thông qua các vi xử lý có cấu trúc ARM thế hệ mới tiết kiệm điện.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
    date: "16/03/2026",
    category: "Thị trường",
    author: "Hoàng Công",
    views: 5200
  },
  {
    id: 4,
    title: "Vì sao bạn nên nâng cấp lên chuẩn Wi-Fi 7 ngay bây giờ?",
    excerpt: "Wi-Fi 7 mang đến băng thông cực rộng lên tới 320 MHz, độ trễ gần như bằng 0, là thiết bị không thể thiếu cho các game thủ.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
    date: "15/03/2026",
    category: "Mạng & Phụ kiện",
    author: "Minh Quân",
    views: 4100
  },
  {
    id: 5,
    title: "Đồng hồ thông minh theo dõi đường huyết không cần lấy máu đã thành hiện thực",
    excerpt: "Sau nhiều năm nghiên cứu, công nghệ cảm biến quang học tiên tiến đã cho phép đo đường huyết liên tục với độ chính xác trên 90%.",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
    date: "14/03/2026",
    category: "Thiết bị đeo",
    author: "Ngọc Lan",
    views: 9300
  }
];

export const trendingNews: NewsArticle[] = [
  {
    id: 6,
    title: "Cách kiểm tra độ chai pin iPhone chính xác 100% không dùng app bên thứ 3",
    excerpt: "",
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=300&q=80",
    date: "10/03/2026",
    category: "Thủ thuật",
    author: "",
    views: 45000
  },
  {
    id: 7,
    title: "Top 5 bàn phím cơ gõ êm nhất dành cho dân văn phòng 2026",
    excerpt: "",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=300&q=80",
    date: "12/03/2026",
    category: "Tư vấn",
    author: "",
    views: 32000
  },
  {
    id: 8,
    title: "Hiểm họa khôn lường từ việc cắm sạc điện thoại qua đêm bằng sạc dỏm",
    excerpt: "",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=300&q=80",
    date: "05/03/2026",
    category: "Cảnh báo",
    author: "",
    views: 28500
  },
  {
    id: 9,
    title: "Bí kíp tối ưu hóa Windows 11 chạy mượt mà trên máy tính cũ",
    excerpt: "",
    image: "https://images.unsplash.com/photo-1618424181497-157f25b6ce5e?auto=format&fit=crop&w=300&q=80",
    date: "08/03/2026",
    category: "Hệ điều hành",
    author: "",
    views: 25000
  }
];
