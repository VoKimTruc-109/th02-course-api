# TH02 – DANH SÁCH HỌC LIỆU REST API

## 1. Giới thiệu

**Tên bài thực hành:** TH02 – Ứng dụng danh sách học liệu lấy từ REST API.

**Tên ứng dụng:** th02-course-api

Ứng dụng được xây dựng bằng React Native và Expo, cho phép lấy dữ liệu học liệu từ REST API, hiển thị danh sách, tìm kiếm, tải lại dữ liệu và xử lý lỗi khi mất kết nối Internet.

## 2. Danh sách chức năng

### Các chức năng đã xây dựng

- Kết nối và lấy dữ liệu từ REST API.
- Hiển thị danh sách học liệu bằng tiếng Việt.
- Hiển thị trạng thái đang tải dữ liệu (Loading).
- Hiển thị thông báo khi xảy ra lỗi kết nối.
- Tìm kiếm học liệu theo tiêu đề và nội dung.
- Thông báo khi không tìm thấy kết quả.
- Có nút thử lại khi xảy ra lỗi.
- Có nút tải lại dữ liệu.
- Hỗ trợ chạy ứng dụng trên Expo Web và Expo Go.

Bài thực hành tập trung vào việc lấy dữ liệu từ REST API, hiển thị danh sách, tìm kiếm và xử lý các trạng thái bất đồng bộ.

## 3. Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| Expo | Khởi tạo và chạy ứng dụng |
| JavaScript | Xử lý logic chương trình |
| REST API | Lấy dữ liệu từ máy chủ |
| JSONPlaceholder | Cung cấp dữ liệu API mẫu |
| React Hooks | Quản lý trạng thái và vòng đời |

### API sử dụng

Sử dụng REST API miễn phí từ JSONPlaceholder để lấy dữ liệu mẫu:

https://jsonplaceholder.typicode.com/posts?_limit=24

## 4. Hướng dẫn cài đặt và chạy chương trình

### Bước 1: Mở thư mục dự án

Mở Terminal tại thư mục `th02-course-api`.

### Bước 2: Cài đặt thư viện

```bash
npm install
```

### Bước 3: Khởi chạy Expo

```bash
npx expo start
```

Hoặc chạy trên trình duyệt:

```bash
npx expo start --tunnel
```

Để sử dụng Expo Go, quét mã QR được hiển thị trong Terminal bằng ứng dụng Expo Go trên điện thoại.

### Bước 4: Truy cập ứng dụng

- Expo Web: Mở địa chỉ localhost được hiển thị.
- Expo Go: Quét mã QR bằng điện thoại.

## 5. Hình ảnh chạy thử chương trình

### 5.1. Giao diện danh sách học liệu

Ứng dụng hiển thị danh sách học liệu được lấy từ REST API, với tiêu đề và nội dung bằng tiếng Việt.

![Danh sách học liệu](images/01-danh-sach-hoc-lieu.png)

### 5.2. Chức năng tìm kiếm học liệu

Nhập từ khóa vào ô tìm kiếm. Ứng dụng lọc danh sách theo tiêu đề và nội dung học liệu.

![Tìm kiếm học liệu](images/02-tim-kiem-hoc-lieu.png)

### 5.3. Tìm kiếm không có kết quả

Khi nhập từ khóa không tồn tại, ứng dụng hiển thị thông báo không có kết quả phù hợp.

![Không có kết quả](images/03-khong-co-ket-qua.png)

### 5.4. Kiểm tra lỗi kết nối API

Tắt kết nối Internet để kiểm tra khả năng xử lý lỗi. Ứng dụng hiển thị thông báo lỗi và nút thử lại.

<img src="images/04-loi-ket-noi-api.jpg" width="300">

### 5.5. Chức năng tải lại dữ liệu

Sau khi kết nối Internet trở lại, người dùng có thể nhấn nút tải lại dữ liệu để lấy danh sách học liệu từ API.

 <img src="images/05-tai-lai-du-lieu.jpg" width="300">

### 5.6. Ứng dụng chạy trên Expo Go

Ứng dụng được mở và kiểm tra trực tiếp trên điện thoại thông qua Expo Go.

![Expo Go trên điện thoại](images/06-expo-go-tren-dien-thoai.jpg)

## 6. Kiểm thử và kết quả

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Kết nối API khi có Internet | ĐÃ XÁC NHẬN |
| 2 | Hiển thị danh sách học liệu | ĐÃ XÁC NHẬN |
| 3 | Tìm kiếm có kết quả | ĐÃ XÁC NHẬN |
| 4 | Tìm kiếm không có kết quả | ĐÃ XÁC NHẬN |
| 5 | Tắt Internet và kiểm tra lỗi | ĐÃ XÁC NHẬN |
| 6 | Kết nối lại và thử tải dữ liệu | ĐÃ XÁC NHẬN |
| 7 | Chạy trên Expo Web | ĐÃ BUNDLED, đã xác nhận giao diện |
| 8 | Chạy trên Expo Go | ĐÃ XÁC NHẬN |

## 7. Ghi chú quá trình học tập với PLAI

Trong quá trình thực hiện bài thực hành, em đã sử dụng PLAI để tìm hiểu cách kết nối REST API, quản lý trạng thái Loading và xử lý lỗi khi ứng dụng không thể kết nối đến máy chủ.

Ngoài ra, em đã nhận được gợi ý về cách sử dụng `SafeAreaProvider` để khắc phục lỗi Safe Area khi chạy trên Expo Web và cách điều chỉnh chiều rộng giao diện để ứng dụng hiển thị gọn gàng hơn trên máy tính.

Sau khi tham khảo hướng dẫn, em chỉnh sửa mã nguồn, chạy lại ứng dụng và kiểm tra các chức năng.
