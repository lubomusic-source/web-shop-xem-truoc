/* Thông tin shop – lấy từ file "Nội dung web và kích thước ảnh".
   Chỗ khách chưa điền giữ nguyên chữ mẫu trong ngoặc vuông [ ]. */
window.SHOP = {
  name: '[TÊN SHOP]',
  phone: '[SỐ ĐIỆN THOẠI]',
  address: '[ĐỊA CHỈ]',
  email: '[EMAIL]',
  social: '[LINK FANPAGE / ZALO]',
  welcome: 'Chào mừng bạn đến với [TÊN SHOP]',
  searchHint: 'Bạn muốn tìm gì hôm nay?',
  freeShipFrom: '[SỐ TIỀN]',
  flashTime: '[GIỜ BẮT ĐẦU – KẾT THÚC]',
  bank: '[TÊN NGÂN HÀNG – SỐ TÀI KHOẢN – CHỦ TÀI KHOẢN]',
  shipFee: '[PHÍ GIAO HÀNG]'
};

window.MENU = [
  { label: 'Trang chủ', href: 'index.html', key: 'home' },
  { label: 'Hàng mới về', href: 'danh-muc.html?sort=new', key: 'new' },
  { label: 'Bán chạy', href: 'danh-muc.html?sort=best', key: 'best' },
  { label: 'Khuyến mãi', href: 'khuyen-mai.html', key: 'sale' },
  { label: 'Tin tức', href: '#', key: 'news', soon: true },
  { label: 'Liên hệ', href: 'lien-he.html', key: 'contact' }
];

window.CATS = [
  { slug: 'thoi-trang-nu', name: 'Thời trang nữ' },
  { slug: 'thoi-trang-nam', name: 'Thời trang nam' },
  { slug: 'me-va-be', name: 'Mẹ & bé' },
  { slug: 'nha-cua-doi-song', name: 'Nhà cửa & đời sống' },
  { slug: 'dien-thoai-phu-kien', name: 'Điện thoại & phụ kiện' },
  { slug: 'my-pham', name: 'Mỹ phẩm' },
  { slug: 'thuc-pham', name: 'Thực phẩm' },
  { slug: 'sach-van-phong-pham', name: 'Sách & văn phòng phẩm' },
  { slug: 'the-thao-du-lich', name: 'Thể thao & du lịch' }
];

/* 20 sản phẩm mẫu. price = giá gốc, sale = giá khuyến mãi (null nếu không giảm). */
window.PRODUCTS = [
  { id: 1,  slug: 'vay-lien-than-co-vuong',      name: 'Váy liền thân cổ vuông',              cat: 'thoi-trang-nu',       price: 389000, sale: 259000, sold: 312, rating: 4.8, isNew: true },
  { id: 2,  slug: 'ao-so-mi-nu-lua-tay-dai',     name: 'Áo sơ mi nữ lụa tay dài',             cat: 'thoi-trang-nu',       price: 329000, sale: null,   sold: 158, rating: 4.7, isNew: true },
  { id: 3,  slug: 'ao-thun-nam-cotton-co-tron',  name: 'Áo thun nam cotton cổ tròn',          cat: 'thoi-trang-nam',      price: 199000, sale: 129000, sold: 640, rating: 4.9, flash: true },
  { id: 4,  slug: 'quan-jean-nam-ong-dung',      name: 'Quần jean nam ống đứng',              cat: 'thoi-trang-nam',      price: 459000, sale: 399000, sold: 205, rating: 4.6 },
  { id: 5,  slug: 'bo-quan-ao-so-sinh-cotton',   name: 'Bộ quần áo sơ sinh cotton (3 bộ)',    cat: 'me-va-be',            price: 259000, sale: 189000, sold: 274, rating: 4.9, flash: true },
  { id: 6,  slug: 'binh-sua-thuy-tinh-240ml',    name: 'Bình sữa thủy tinh 240ml',            cat: 'me-va-be',            price: 219000, sale: null,   sold: 96,  rating: 4.8, isNew: true },
  { id: 7,  slug: 'bo-hop-thuy-tinh-5-mon',      name: 'Bộ hộp đựng thực phẩm thủy tinh 5 món', cat: 'nha-cua-doi-song',  price: 349000, sale: 249000, sold: 188, rating: 4.7, flash: true },
  { id: 8,  slug: 'chao-chong-dinh-26cm',        name: 'Chảo chống dính 26cm',                cat: 'nha-cua-doi-song',    price: 289000, sale: 219000, sold: 233, rating: 4.6 },
  { id: 9,  slug: 'tai-nghe-bluetooth',          name: 'Tai nghe bluetooth không dây',        cat: 'dien-thoai-phu-kien', price: 499000, sale: 299000, sold: 512, rating: 4.7, flash: true },
  { id: 10, slug: 'sac-nhanh-20w-cap-type-c',    name: 'Sạc nhanh 20W kèm cáp Type-C',        cat: 'dien-thoai-phu-kien', price: 189000, sale: 149000, sold: 421, rating: 4.8 },
  { id: 11, slug: 'op-lung-dien-thoai-trong',    name: 'Ốp lưng điện thoại trong suốt',       cat: 'dien-thoai-phu-kien', price: 79000,  sale: null,   sold: 870, rating: 4.5, isNew: true },
  { id: 12, slug: 'sua-rua-mat-diu-nhe-150ml',   name: 'Sữa rửa mặt dịu nhẹ 150ml',           cat: 'my-pham',             price: 169000, sale: 139000, sold: 367, rating: 4.8 },
  { id: 13, slug: 'kem-chong-nang-spf50',        name: 'Kem chống nắng SPF50 50ml',           cat: 'my-pham',             price: 259000, sale: 199000, sold: 455, rating: 4.9, flash: true },
  { id: 14, slug: 'hat-dieu-rang-muoi-500g',     name: 'Hạt điều rang muối 500g',             cat: 'thuc-pham',           price: 229000, sale: 189000, sold: 298, rating: 4.8 },
  { id: 15, slug: 'tra-o-long-tui-loc',          name: 'Trà ô long túi lọc (50 gói)',         cat: 'thuc-pham',           price: 149000, sale: null,   sold: 143, rating: 4.7, isNew: true },
  { id: 16, slug: 'so-tay-bia-da-a5',            name: 'Sổ tay bìa da A5',                    cat: 'sach-van-phong-pham', price: 99000,  sale: 69000,  sold: 389, rating: 4.8, flash: true },
  { id: 17, slug: 'bo-but-bi-10-mau',            name: 'Bộ bút bi 10 màu',                    cat: 'sach-van-phong-pham', price: 49000,  sale: null,   sold: 702, rating: 4.6 },
  { id: 18, slug: 'binh-giu-nhiet-inox-500ml',   name: 'Bình giữ nhiệt inox 500ml',           cat: 'the-thao-du-lich',    price: 199000, sale: 159000, sold: 331, rating: 4.7, isNew: true },
  { id: 19, slug: 'tham-tap-yoga-6mm',           name: 'Thảm tập yoga 6mm',                   cat: 'the-thao-du-lich',    price: 279000, sale: 219000, sold: 176, rating: 4.8 },
  { id: 20, slug: 'balo-du-lich-chong-nuoc-30l', name: 'Balo du lịch chống nước 30L',         cat: 'the-thao-du-lich',    price: 399000, sale: 329000, sold: 264, rating: 4.7, isNew: true }
];
