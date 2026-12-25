
const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=24';

export const fetchCourses = async () => {
  try {
    const response = await fetch(API_URL);

    // Kiểm tra trạng thái HTTP
    if (!response.ok) {
      throw new Error(`Lỗi HTTP: ${response.status}`);
    }

    // Chuyển dữ liệu JSON
    const data = await response.json();

    // Kiểm tra dữ liệu trả về
    if (!Array.isArray(data)) {
      throw new Error('Dữ liệu API không hợp lệ');
    }

    return data;
  } catch (error) {
    throw new Error(
      error.message || 'Không thể kết nối đến máy chủ'
    );
  }
};
