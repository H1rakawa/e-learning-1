# ABC Holding - About Page

## 📋 Tổng quan
Trang About được xây dựng với 6 component chính, mỗi component có chức năng và thiết kế riêng biệt, tạo nên một trang web hoàn chỉnh và chuyên nghiệp.

## 🏗️ Cấu trúc Component

### 1. **Header** (`Header.js`)
- **Vị trí**: Thanh điều hướng trên cùng
- **Tính năng**: 
  - Logo công ty "ABC HOLDING"
  - Navigation menu (BUSINESS, ABOUT, CONTACT)
  - Mega-menu cho BUSINESS
  - Search icon và language selector (EN)
  - Theme toggle (sáng/tối)
- **Đặc điểm**: Sticky header, responsive design

### 2. **Breadcrumbs** (`Breadcrumbs.js`)
- **Vị trí**: Ngay dưới header
- **Tính năng**:
  - Hiển thị đường dẫn: A > General introduction
  - Icon home và navigation links
  - Hỗ trợ SEO và UX
- **Styling**: Light grey background với border

### 3. **About Hero** (`AboutHero.js`)
- **Vị trí**: Phần giới thiệu chính
- **Tính năng**:
  - Hero image (Thành phố Hồ Chí Minh với Landmark 81)
  - Tiêu đề chính "ABC HOLDING"
  - Mô tả công ty
  - Danh sách 3 lĩnh vực hoạt động (Entertainment, Technology, Retail)
- **Styling**: Light grey background, card layout cho business areas

### 4. **Core Values** (`CoreValues.js`)
- **Vị trí**: Phần giá trị cốt lõi
- **Tính năng**:
  - Layout 3 cột bằng nhau
  - 3 giá trị: Human Resources, Vision/Mission/Core Values, Customer Relations
  - Mỗi card có đường kẻ xanh bên trái
  - Link "VIEW DETAIL →" với animation
- **Styling**: White cards với blue accent, hover effects

### 5. **Member Brands** (`MemberBrands.js`)
- **Vị trí**: Phần thương hiệu thành viên
- **Tính năng**:
  - Dark blue background
  - Content bên trái (tiêu đề + mô tả)
  - Grid logo brands bên phải (3x2)
  - Carousel navigation với arrows và dots
  - 6 brands: AI Media Films, abc Pictures, bầu House, ABC Retail, Growth Bold, ABC Tech
- **Styling**: White logos trong squares, carousel controls

### 6. **Footer** (`Footer.js`)
- **Vị trí**: Chân trang
- **Tính năng**:
  - Dark blue background
  - 3 cột: Company info, Quick links, News & Events
  - Copyright và Privacy Policy
  - Social media links (Facebook, Telegram)
- **Styling**: Multi-column layout, white text

## 🎨 Theme System
- **Light Mode**: White background, dark text, blue accents
- **Dark Mode**: Dark background, light text, blue accents
- **CSS Variables**: Sử dụng CSS custom properties cho consistent theming
- **Smooth Transitions**: Animation mượt mà khi chuyển đổi theme

## 📱 Responsive Design
- **Desktop**: Layout đầy đủ với grid systems
- **Tablet**: Adaptive layouts cho medium screens
- **Mobile**: Stacked layouts, mobile-friendly navigation
- **Breakpoints**: Tailwind CSS responsive classes

## 🚀 Features
- **Mega Menu**: Dropdown menu cho BUSINESS với hover effects
- **Carousel**: Brand logos với navigation controls
- **Hover Effects**: Smooth animations và transitions
- **Accessibility**: ARIA labels, keyboard navigation
- **Performance**: Lazy loading images, optimized animations

## 📁 File Structure
```
src/app/
├── about/
│   └── page.js                 # Main About page
├── components/shared/
│   ├── Header.js               # Header component
│   ├── Footer.js               # Footer component
│   ├── Breadcrumbs.js          # Breadcrumbs component
│   ├── AboutHero.js            # Hero section component
│   ├── CoreValues.js           # Core values component
│   ├── MemberBrands.js         # Member brands component
│   ├── MegaMenu.js             # Mega menu component
│   ├── ThemeToggle.js          # Theme toggle component
│   └── icons/
│       └── bold.js             # Icon components
├── globals.css                  # Global styles và theme variables
└── layout.js                    # Root layout với ThemeProvider
```

## 🎯 Sử dụng
1. **Import components** vào trang About
2. **Customize content** theo nhu cầu
3. **Adjust styling** thông qua CSS variables
4. **Add new brands** vào MemberBrands component
5. **Modify navigation** trong Header component

## 🔧 Customization
- **Colors**: Thay đổi trong `globals.css` CSS variables
- **Content**: Cập nhật text và images trong từng component
- **Layout**: Điều chỉnh grid systems và spacing
- **Animations**: Tùy chỉnh transitions và hover effects

## 📝 Notes
- Tất cả components đều hỗ trợ theme switching
- Responsive design được tích hợp sẵn
- Accessibility features được implement
- Performance optimizations đã được áp dụng

