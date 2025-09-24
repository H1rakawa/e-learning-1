# Cập nhật Pagination và Nút "Tất cả" cho News Page

## Tổng quan
Đã thực hiện các cập nhật sau cho trang tin tức:

1. **Thêm nút "Tất cả"** trong CategoryFilterTabs để hiển thị tất cả sản phẩm
2. **Tích hợp pagination** vào ArticlesGrid với logic hiển thị khi có nhiều hơn 5 items
3. **Cập nhật logic URL parameters** để hỗ trợ pagination và filtering

## Các thay đổi chi tiết

### 1. CategoryFilterTabs.js
- ✅ Thêm nút "Tất cả" ở đầu danh sách categories
- ✅ Cập nhật logic xử lý URL parameters
- ✅ Thêm useEffect để sync activeCategory với URL parameters
- ✅ Cập nhật styling cho nút "Tất cả"

### 2. ArticlesGrid.js
- ✅ Thêm state management cho pagination (currentPage, totalPages, totalCount)
- ✅ Cập nhật logic fetch data với pagination từ Directus
- ✅ Thêm filter logic để hỗ trợ hiển thị tất cả sản phẩm khi không có category
- ✅ Tích hợp Pagination component
- ✅ Chỉ hiển thị pagination khi totalCount > 5

### 3. Pagination.js
- ✅ Cập nhật logic xử lý URL parameters
- ✅ Sử dụng URLSearchParams để quản lý query string
- ✅ Hỗ trợ navigation giữa các trang với category filtering

### 4. news/page.js
- ✅ Loại bỏ pagination cũ và state management không cần thiết
- ✅ Đơn giản hóa component chỉ còn render các component con

## Tính năng mới

### Nút "Tất cả"
- Hiển thị ở đầu danh sách categories
- Khi click sẽ hiển thị tất cả bài viết (không filter theo category)
- URL sẽ là `/news` (không có query parameters)

### Pagination
- Tự động hiển thị khi có nhiều hơn 5 bài viết
- Hỗ trợ navigation giữa các trang
- Giữ nguyên category filter khi chuyển trang
- URL format: `/news?category=ID&page=NUMBER`

### URL Parameters
- `category`: ID của category được chọn
- `page`: Số trang hiện tại (bắt đầu từ 1)
- Khi page=1, parameter page sẽ bị loại bỏ khỏi URL

## Cách sử dụng

1. **Xem tất cả bài viết**: Click nút "Tất cả"
2. **Filter theo category**: Click vào tên category
3. **Chuyển trang**: Sử dụng các nút pagination ở cuối danh sách
4. **URL sharing**: Có thể share URL với pagination và category parameters

## Lưu ý kỹ thuật

- Pagination chỉ hiển thị khi có nhiều hơn 5 items
- Mỗi trang hiển thị tối đa 5 bài viết
- State được sync với URL parameters
- Hỗ trợ browser back/forward buttons
- Responsive design cho mobile và desktop

