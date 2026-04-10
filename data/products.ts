export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: string;
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
}

export const productsData: Product[] = [
  {
    id: 1,
    name: "iPhone 15 Pro Max 256GB",
    price: 29990000,
    originalPrice: 34990000,
    description: "Sản phẩm flagship mới nhất từ Apple với vỏ titan siêu nhẹ và camera tele 5x đẳng cấp.",
    image: "https://bvtmobile.com/uploads/source/iphone-15-pro-max/product-15-pm/iphone-15-pro-max-blue-thumbnew-600x600.jpg", 
    category: "Điện thoại",
    rating: 4.9,
    reviewsCount: 1245,
    isNew: true
  },
  {
    id: 2,
    name: "MacBook Air M2 8GB/256GB",
    price: 24500000,
    originalPrice: 28990000,
    description: "Chiếc laptop mỏng nhẹ, thiết kế hoàn toàn mới với sức mạnh vi xử lý M2.",
    image: "https://zshop.vn/images/thumbnails/1357/1000/detailed/100/macbook-air-spacegray-gallery2-20220606_GEO_US_yhju-ku.jpg",
    category: "Laptop",
    rating: 4.8,
    reviewsCount: 890
  },
  {
    id: 3,
    name: "Samsung Galaxy S24 Ultra 5G",
    price: 26150000,
    originalPrice: 33990000,
    description: "Smartphone Android cao cấp tích hợp Galaxy AI đột phá, khung viền titan titanium.",
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-s24-ultra_6_.png",
    category: "Điện thoại",
    rating: 4.7,
    reviewsCount: 654,
    isNew: true
  },
  {
    id: 4,
    name: "Dell XPS 13 9315 Plus",
    price: 21900000,
    originalPrice: 25500000,
    description: "Laptop doanh nhân siêu mỏng, hiệu năng vượt trội với chip thế hệ mới.",
    image: "https://onlylap.vn/wp-content/uploads/2024/06/dell-xps-13-9315-2.webp",
    category: "Laptop",
    rating: 4.6,
    reviewsCount: 420
  },
  {
    id: 5,
    name: "Tai nghe AirPods Pro 2",
    price: 5890000,
    originalPrice: 6990000,
    description: "Tai nghe in-ear chống ồn chủ động xuất sắc, cổng sạc Type-C tiện dụng.",
    image: "https://bizweb.dktcdn.net/100/356/047/products/airpods-pro-2-jpeg.jpg?v=1685453688050", 
    category: "Phụ kiện",
    rating: 4.9,
    reviewsCount: 2315
  },
  {
    id: 6,
    name: "Apple Watch Series 9 GPS 41mm",
    price: 9490000,
    originalPrice: 10490000,
    description: "Đồng hồ thông minh theo dõi sức khỏe, chip S9 SiP mạnh mẽ cùng thao tác chạm hai lần.",
    image: "/applewatch.png",
    category: "Đồng hồ thông minh",
    rating: 4.8,
    reviewsCount: 512,
    isNew: true
  },
  {
    id: 7,
    name: "iPad Pro 11 inch M2 WiFi 128GB",
    price: 20490000,
    originalPrice: 23990000,
    description: "Máy tính bảng cao cấp nhất với chip M2, màn hình Liquid Retina sắc nét.",
    image: "/ipad.png",
    category: "Tablet",
    rating: 4.9,
    reviewsCount: 889
  },
  {
    id: 8,
    name: "Chuột không dây Logitech MX Master 3S",
    price: 2590000,
    originalPrice: 2990000,
    description: "Chuột làm việc đỉnh cao, click yên tĩnh và cuộn từ tính siêu tốc.",
    image: "/logitech.png",
    category: "Phụ kiện",
    rating: 4.8,
    reviewsCount: 1024
  },
  {
    id: 9,
    name: "Sony PlayStation 5 (PS5) Standard",
    price: 13990000,
    originalPrice: 15490000,
    description: "Máy chơi game console thế hệ mới mang lại trải nghiệm 4K 120fps siêu mượt mà.",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=400&q=80",
    category: "Gaming",
    rating: 4.9,
    reviewsCount: 3045,
    isNew: true
  },
  {
    id: 10,
    name: "Màn hình LG UltraGear 27 inch 165Hz",
    price: 6490000,
    originalPrice: 7990000,
    description: "Màn hình gaming tần số quét cao 165Hz, phản hồi 1ms và màu sắc chuẩn sRGB 99%.",
    image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&w=400&q=80",
    category: "Màn hình",
    rating: 4.7,
    reviewsCount: 450
  },
  {
    id: 11,
    name: "Tai nghe over-ear Sony WH-1000XM5",
    price: 7490000,
    originalPrice: 8590000,
    description: "Tai nghe chụp tai có tính năng chống ồn chủ động ANC tốt nhất thế giới.",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=400&q=80",
    category: "Âm thanh",
    rating: 4.8,
    reviewsCount: 1289
  },
  {
    id: 12,
    name: "Bàn phím cơ Keychron Q1 Pro",
    price: 4590000,
    originalPrice: 5190000,
    description: "Bàn phím cơ custom vỏ nhôm nguyên khối, hỗ trợ kết nối không dây Bluetooth.",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=400&q=80",
    category: "Phụ kiện",
    rating: 4.9,
    reviewsCount: 312
  },
  {
    id: 13,
    name: "Oculus Quest 3 128GB VR Headset",
    price: 14500000,
    originalPrice: 16000000,
    description: "Kính thực tế ảo thế hệ mới với độ phân giải cao, hỗ trợ Mixed Reality.",
    image: "https://images.unsplash.com/photo-1622979135240-caa6648190b8?auto=format&fit=crop&w=400&q=80",
    category: "Gaming",
    rating: 4.8,
    reviewsCount: 890,
    isNew: true
  },
  {
    id: 14,
    name: "Samsung Galaxy Z Fold 5 256GB",
    price: 36990000,
    originalPrice: 40990000,
    description: "Điện thoại gập cao cấp với bản lề Flex hiện đại, vi xử lý Snapdragon 8 Gen 2.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJIBMM-QaaKSvzg9MuKIWTKFVc8-DpSXFmGQ&s",
    category: "Điện thoại",
    rating: 4.7,
    reviewsCount: 420
  },
  {
    id: 15,
    name: "iPad Mini 6 64GB WiFi",
    price: 11990000,
    originalPrice: 13500000,
    description: "Máy tính bảng nhỏ gọn, cấu hình mạnh mẽ với chip A15 Bionic và hỗ trợ Apple Pencil.",
    image: "/ipad.png",
    category: "Tablet",
    rating: 4.8,
    reviewsCount: 1102
  },
  {
    id: 16,
    name: "Máy ảnh Mirrorless Sony Alpha A7 IV",
    price: 58900000,
    originalPrice: 62000000,
    description: "Máy ảnh không gương lật Full-frame hỗ trợ quay phim 4K chuyên nghiệp.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=80",
    category: "Camera",
    rating: 4.9,
    reviewsCount: 234
  },
  {
    id: 17,
    name: "Loa Bluetooth Marshall Stanmore III",
    price: 8990000,
    originalPrice: 9990000,
    description: "Loa không dây cao cấp với thiết kế cổ điển sang trọng và âm bass sâu chắc.",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=400&q=80",
    category: "Âm thanh",
    rating: 4.8,
    reviewsCount: 567
  },
  {
    id: 18,
    name: "Apple TV 4K 2022 64GB",
    price: 3500000,
    originalPrice: 4200000,
    description: "Đầu phát truyền hình Internet với chip A15 Bionic mạnh mẽ, hỗ trợ HDR10+ và Dolby Vision.",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=400&q=80",
    category: "Smarthome",
    rating: 4.7,
    reviewsCount: 310
  },
  {
    id: 19,
    name: "Asus ROG Zephyrus G14 2023",
    price: 36900000,
    originalPrice: 41000000,
    description: "Laptop gaming kết hợp thiết kế siêu mỏng nhẹ, trang bị card đồ họa RTX 4060.",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=400&q=80",
    category: "Laptop",
    rating: 4.8,
    reviewsCount: 450,
    isNew: true
  },
  {
    id: 20,
    name: "Apple iPhone 14 128GB",
    price: 18500000,
    originalPrice: 20500000,
    description: "Điện thoại Apple thiết kế hiện đại, camera cải tiến chụp thiếu sáng vượt trội.",
    image: "data:image/jpeg;base64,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",
    category: "Điện thoại",
    rating: 4.8,
    reviewsCount: 2311
  },
  {
    id: 21,
    name: "Ổ cứng SSD Samsung 980 PRO 1TB PCIe 4.0",
    price: 2450000,
    originalPrice: 2800000,
    description: "Ổ cứng SSD NVMe tốc độ đọc ghi lên tới 7000MB/s, hoàn hảo cho PC gaming và PS5.",
    image: "https://images.unsplash.com/photo-1632865955620-3023e387c8ea?auto=format&fit=crop&w=400&q=80",
    category: "Phụ kiện",
    rating: 4.9,
    reviewsCount: 1045
  },
  {
    id: 22,
    name: "Bàn làm việc thông minh ErgoEdge",
    price: 4990000,
    originalPrice: 6500000,
    description: "Bàn nâng hạ độ cao bằng điện, hỗ trợ tư thế làm việc chuẩn Ergonomic.",
    image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=400&q=80",
    category: "Nội thất",
    rating: 4.8,
    reviewsCount: 212
  },
  {
    id: 23,
    name: "MacBook Pro 14 inch M3 Pro",
    price: 49990000,
    originalPrice: 52990000,
    description: "Laptop chuyên dụng cho đồ họa và lập trình với sức mạnh kinh ngạc từ Apple M3 Pro.",
    image: "/macbook.png",
    category: "Laptop",
    rating: 4.9,
    reviewsCount: 301,
    isNew: true
  },
  {
    id: 24,
    name: "Samsung Galaxy Tab S9 Ultra 256GB",
    price: 28900000,
    originalPrice: 32000000,
    description: "Tablet cao cấp màn hình khổng lồ 14.6 inch, kháng nước bụi IP68 và kèm bút S Pen.",
    image: "/samsung.png",
    category: "Tablet",
    rating: 4.8,
    reviewsCount: 154
  },
  {
    id: 25,
    name: "Microphone Rode NT-USB Mini",
    price: 2650000,
    originalPrice: 3000000,
    description: "Micro thu âm podcast và streaming chuyên nghiệp, thiết kế để bàn nhỏ gọn.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=400&q=80",
    category: "Phụ kiện",
    rating: 4.7,
    reviewsCount: 521
  },
  {
    id: 26,
    name: "Tay cầm Xbox Elite Wireless Controller Series 2",
    price: 4200000,
    originalPrice: 4800000,
    description: "Tay cầm chơi game cao cấp cho PC và Xbox với độ tùy biến cao và pin sạc lõi.",
    image: "https://images.unsplash.com/photo-1627987216962-421731be7fb8?auto=format&fit=crop&w=400&q=80",
    category: "Gaming",
    rating: 4.8,
    reviewsCount: 887
  },
  {
    id: 27,
    name: "Robot hút bụi Roborock S8 Pro Ultra",
    price: 24900000,
    originalPrice: 28000000,
    description: "Robot hút bụi lau nhà hàng đầu với Dock tự động sấy khô, giặt giẻ và hút rác.",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80",
    category: "Smarthome",
    rating: 4.9,
    reviewsCount: 342,
    isNew: true
  },
  {
    id: 28,
    name: "Xiaomi 14 Pro 256GB",
    price: 21500000,
    originalPrice: 24000000,
    description: "Flagship Xiaomi trang bị thấu kính Leica Summilux và chip Snapdragon 8 Gen 3 đỉnh cao.",
    image: "https://www.duchuymobile.com/images/detailed/63/xiaomi-14-pro-titan.jpg", 
    category: "Điện thoại",
    rating: 4.7,
    reviewsCount: 650
  },
  {
    id: 29,
    name: "Màn hình Dell UltraSharp U2723QE 4K",
    price: 13990000,
    originalPrice: 15500000,
    description: "Màn hình đồ họa 27 inch 4K sử dụng công nghệ tấm nền IPS Black độc quyền.",
    image: "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=400&q=80",
    category: "Màn hình",
    rating: 4.8,
    reviewsCount: 425
  },
  {
    id: 30,
    name: "Flycam DJI Mini 4 Pro",
    price: 19500000,
    originalPrice: 21900000,
    description: "Drone quay phim 4K siêu nhẹ dưới 250g, cảm biến tránh vật cản đa hướng thông minh.",
    image: "https://images.unsplash.com/photo-1579820010410-c10411aaaa88?auto=format&fit=crop&w=400&q=80",
    category: "Camera",
    rating: 4.9,
    reviewsCount: 158,
    isNew: true
  },
  {
    id: 31,
    name: "Google Pixel 8 Pro 128GB",
    price: 23900000,
    originalPrice: 26000000,
    description: "Điện thoại AI đột phá đến từ Google, hỗ trợ update phần mềm tới 7 năm.",
    image: "https://sonpixel.vn/wp-content/uploads/2023/08/Google-Pixel-8-Pro-SonPixel.jpg",
    category: "Điện thoại",
    rating: 4.8,
    reviewsCount: 512
  },
  {
    id: 32,
    name: "Tai nghe True Wireless Sennheiser Momentum 3",
    price: 6190000,
    originalPrice: 6990000,
    description: "Tai nghe true wireless audiophile với chất lượng âm thanh đặc trưng vượt trội.",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80",
    category: "Âm thanh",
    rating: 4.7,
    reviewsCount: 235
  },
  {
    id: 33,
    name: "Bảng vẽ điện tử Wacom Cintiq 16",
    price: 15900000,
    originalPrice: 17500000,
    description: "Bảng vẽ phác thảo tích hợp màn hình FHD, hoàn hảo cho họa sĩ và dân thiết kế đồ họa.",
    image: "https://images.unsplash.com/photo-1621217646580-f65df93a650d?auto=format&fit=crop&w=400&q=80",
    category: "Phụ kiện",
    rating: 4.8,
    reviewsCount: 189
  },
  {
    id: 34,
    name: "Máy chơi game Nintendo Switch OLED",
    price: 7990000,
    originalPrice: 8990000,
    description: "Console cầm tay với độ tương phản cực sâu từ màn OLED 7 inch, hỗ trợ docking mode.",
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=400&q=80",
    category: "Gaming",
    rating: 4.8,
    reviewsCount: 3004
  },
  {
    id: 35,
    name: "Pin sạc dự phòng Anker Prime 20000mAh 200W",
    price: 3200000,
    originalPrice: 3800000,
    description: "Sạc dự phòng công suất siêu cao, đủ khả năng sạc cho cả MacBook Pro và iPhone 15.",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=400&q=80",
    category: "Phụ kiện",
    rating: 4.9,
    reviewsCount: 885
  },
  {
    id: 36,
    name: "Bàn phím cơ Logitech G915 TKL Lightspeed",
    price: 4990000,
    originalPrice: 5690000,
    description: "Bàn phím cơ không dây Low-profile cao cấp dành cho gaming, siêu nhạy siêu mượt.",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=400&q=80",
    category: "Gaming",
    rating: 4.7,
    reviewsCount: 1045
  },
  {
    id: 37,
    name: "Lenovo Legion Pro 5i Gen 8",
    price: 38500000,
    originalPrice: 42000000,
    description: "Sức mạnh PC thu gọn vào laptop với chip Intel Core i9 và card RTX 4070 cực chiến.",
    image: "/macbook.png",
    category: "Laptop",
    rating: 4.8,
    reviewsCount: 310
  },
  {
    id: 38,
    name: "Chuột Gaming Razer DeathAdder V3 Pro",
    price: 3590000,
    originalPrice: 3990000,
    description: "Chuột FPS với trọng lượng vỏn vẹn 63g, công thái học siêu đỉnh cho eSport.",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb5c3c2c?auto=format&fit=crop&w=400&q=80",
    category: "Gaming",
    rating: 4.9,
    reviewsCount: 712,
    isNew: true
  },
  {
    id: 39,
    name: "Đồng hồ Garmin Fenix 7X Sapphire Solar",
    price: 21990000,
    originalPrice: 23990000,
    description: "Đồng hồ GPS ngoài trời đa môn thể thao, tích hợp mặt kính sạc năng lượng mặt trời.",
    image: "/applewatch.png",
    category: "Đồng hồ thông minh",
    rating: 4.8,
    reviewsCount: 405
  },
  {
    id: 40,
    name: "Máy đọc sách Amazon Kindle Paperwhite 5 16GB",
    price: 3600000,
    originalPrice: 4200000,
    description: "Máy đọc sách màn hình chói, kháng nước, dung lượng pin dùng mòn mỏi tới 10 tuần.",
    image: "https://images.unsplash.com/photo-1592496001020-d31bd830651f?auto=format&fit=crop&w=400&q=80",
    category: "Tablet",
    rating: 4.9,
    reviewsCount: 2011
  },
  {
    id: 41,
    name: "Máy chiếu di động XGIMI Halo+",
    price: 18990000,
    originalPrice: 21000000,
    description: "Máy chiếu mini có pin sạc tích hợp, độ sáng 900 ANSI Lumens với loa Harman Kardon.",
    image: "https://images.unsplash.com/photo-1582711012124-a56cf82307a0?auto=format&fit=crop&w=400&q=80",
    category: "Phụ kiện",
    rating: 4.7,
    reviewsCount: 154
  },
  {
    id: 42,
    name: "Apple AirTag (Pack 4 cái)",
    price: 2690000,
    originalPrice: 3000000,
    description: "Thiết bị theo dõi thông minh, dễ dàng tìm kiếm ví, chìa khóa thông qua Find My.",
    image: "/airpods.png",
    category: "Phụ kiện",
    rating: 4.9,
    reviewsCount: 1354
  },
  {
    id: 43,
    name: "Tai nghe Sony WF-1000XM5 True Wireless",
    price: 6490000,
    originalPrice: 7290000,
    description: "Phiên bản thiết kế nhỏ gọn hơn, chống ồn tốt hơn và chất âm hi-res đỉnh cao.",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80",
    category: "Âm thanh",
    rating: 4.8,
    reviewsCount: 940,
    isNew: true
  },
  {
    id: 44,
    name: "Ghế công thái học Herman Miller Aeron",
    price: 35000000,
    originalPrice: 38000000,
    description: "Huyền thoại ghế Ergonomic, hỗ trợ thắt lưng và cảm giác ngồi êm ái mọi tư thế.",
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=400&q=80",
    category: "Nội thất",
    rating: 4.9,
    reviewsCount: 310
  },
  {
    id: 45,
    name: "Bo mạch chủ ASUS ROG Maximus Z790 Hero",
    price: 15990000,
    originalPrice: 16990000,
    description: "Mainboard PC cao cấp hỗ trợ chip Intel Gen 13/14, Wi-Fi 6E và hàng loạt cổng kết nối.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80",
    category: "Linh kiện",
    rating: 4.8,
    reviewsCount: 124
  },
  {
    id: 46,
    name: "Card đồ họa NVIDIA GeForce RTX 4090 24GB",
    price: 52000000,
    originalPrice: 55000000,
    description: "GPU mạnh mẽ nhất thế giới ở thời điểm hiện tại, sẵn sàng cày nát mọi game 4K.",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=400&q=80",
    category: "Linh kiện",
    rating: 4.9,
    reviewsCount: 211
  },
  {
    id: 47,
    name: "Router Wifi 6 ASUS RT-AX88U Pro",
    price: 5890000,
    originalPrice: 6500000,
    description: "Bộ định tuyến siêu tốc độ, phủ sóng mượt mà mọi khu vực trong căn biệt thự.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=400&q=80",
    category: "Smarthome",
    rating: 4.8,
    reviewsCount: 388
  },
  {
    id: 48,
    name: "Apple Mac Studio M2 Max",
    price: 54990000,
    originalPrice: 56990000,
    description: "Máy tính bàn sáng tạo đỉnh cao, với hiệu năng xử lý đồ họa gấp rưỡi các bản Mac Pro cũ.",
    image: "/macbook.png",
    category: "Máy tính",
    rating: 4.9,
    reviewsCount: 194
  },
  {
    id: 49,
    name: "Tai nghe Beyerdynamic DT 900 PRO X",
    price: 7200000,
    originalPrice: 8000000,
    description: "Tai nghe Studio Open-back chất lượng đỉnh cao của Đức dành cho việc mix nhạc.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    category: "Âm thanh",
    rating: 4.8,
    reviewsCount: 156
  },
  {
    id: 50,
    name: "Camera an ninh Ezviz C6N 1080p",
    price: 590000,
    originalPrice: 750000,
    description: "Giải pháp an ninh tại gia với giá thành lý tưởng, quay quét 360 độ ban đêm rõ nét.",
    image: "https://images.unsplash.com/photo-1557825835-70d97c4aa567?auto=format&fit=crop&w=400&q=80",
    category: "Smarthome",
    rating: 4.7,
    reviewsCount: 4125
  }
];
