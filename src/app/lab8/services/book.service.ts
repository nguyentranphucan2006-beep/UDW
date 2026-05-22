import { Injectable, signal } from '@angular/core';
import { Book } from '../interfaces/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  books: Book[] = [
    {
      "id": "67d0",
      "title": "Vua chúa Việt và những điều chưa biết",
      "image": "/image/ebooknew1.jpg",
      "category": "Lịch sử - Chính trị",
      "author": "Lê Tiên Long",
      "description": "Cuốn sách là tập hợp những câu chuyện về vua chúa Việt Nam qua các triều đại.",
      "pages": 236,
      "price": 60000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2023",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d1",
      "title": "Phan Yên thành binh biến ký - Toàn cảnh cuộc nổi dậy của Lê Văn Khôi",
      "image": "/image/ebooknew2.jpg",
      "category": "Lịch sử - Chính trị",
      "author": "Trần Hoàng Vũ",
      "description": "Cuộc binh biến thành Phiên An (1833 - 1835) là biến động chính trị to lớn ở Nam Kỳ.",
      "pages": 417,
      "price": 92000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2023",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d2",
      "title": "Quá trình phi thực dân hóa và con đường đi lên xã hội hiện đại",
      "image": "/image/ebooknew3.jpg",
      "category": "Văn hóa xã hội",
      "author": "GS. TS. NGND. Đỗ Thanh Bình",
      "description": "Quá trình phi thực dân hóa ở các nước Á, Phi và Mỹ Latinh.",
      "pages": 583,
      "price": 134000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2023",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d3",
      "title": "English Grammar in Use for ESL Writing - Ngữ pháp tiếng Anh ứng dụng trong kỹ năng viết",
      "image": "/image/ebooknew4.jpg",
      "category": "Giáo trình",
      "author": "Phan Thế Hưng, Ph.D",
      "description": "Cuốn sách hỗ trợ người học cải thiện khả năng chiến lược ngôn ngữ qua các tài liệu trình bày.",
      "pages": 334,
      "price": 64000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d4",
      "title": "Con em chúng ta học gì trong nhà trường?",
      "image": "/image/ebooknew5.jpg",
      "category": "Giáo trình",
      "author": "Nguyễn Minh Hải",
      "description": "Cuốn sách tập hợp 40 bài viết về nội dung và phương pháp giáo dục.",
      "pages": 204,
      "price": 41000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d5",
      "title": "Một mình một ngựa",
      "image": "/image/ebooksph1.jpg",
      "category": "Văn hóa xã hội",
      "author": "Ma Văn Kháng",
      "description": "Đây là phần mô tả chi tiết sách...",
      "pages": 347,
      "price": 51000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d6",
      "title": "Người gieo chữ",
      "image": "/image/ebooksph2.jpg",
      "category": "Giáo trình",
      "author": "Phùng Quang Thuận",
      "description": "Đây là phần mô tả chi tiết sách...",
      "pages": 177,
      "price": 63000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d7",
      "title": "Gặp gỡ ở La Pan Tẩn",
      "image": "/image/ebooksph3.jpg",
      "category": "Văn hóa xã hội",
      "author": "Ma Văn Kháng",
      "description": "La Pan Tẩn, một cuốn sách lạ, muốn hiểu nó phải lần giở từ trang đầu và đọc kĩ từng dòng.",
      "pages": 255,
      "price": 38000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d8",
      "title": "Phút giây huyền diệu",
      "image": "/image/ebooksph4.jpg",
      "category": "Văn hóa xã hội",
      "author": "Ma Văn Kháng",
      "description": "Đây là phần mô tả chi tiết sách...",
      "pages": 357,
      "price": 52000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d9",
      "title": "Chim én liệng trời cao",
      "image": "/image/ebooksph5.jpg",
      "category": "Thiếu nhi",
      "author": "Ma Văn Kháng",
      "description": "Những con chim én có tài bay liệng đáng được xếp vào bậc cao thủ.",
      "pages": 389,
      "price": 56000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d10",
      "title": "Doanh nhân Việt Nam trong lịch sử",
      "image": "/image/ebooknb1.jpg",
      "category": "Kinh tế",
      "author": "Trần Thuận (Chủ biên)",
      "description": "Doanh nhân Việt luôn để lại nhiều bài học cho hậu thế.",
      "pages": 506,
      "price": 74000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d11",
      "title": "Đã có Mắm còn thêm Xì Dầu",
      "image": "/image/ebooknb2.jpg",
      "category": "Văn hóa xã hội",
      "author": "Nguyễn Thị Thanh Bình",
      "description": "Một con mèo mất mẹ được một bà mẹ mang về nhà.",
      "pages": 210,
      "price": 28000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d12",
      "title": "Câu chuyện khoa học",
      "image": "/image/ebooknb3.jpg",
      "category": "Giáo trình",
      "author": "Nguyễn Văn A",
      "description": "Đây là phần mô tả chi tiết sách...",
      "pages": 300,
      "price": 100000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Không có"
    },
    {
      "id": "67d13",
      "title": "Người quay tơ",
      "image": "/image/ebooknb4.jpg",
      "category": "Văn hóa xã hội",
      "author": "Nhất Linh",
      "description": "Tác phẩm là tuyển tập 11 truyện ngắn của nhà văn Nhất Linh.",
      "pages": 86,
      "price": 20000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d14",
      "title": "Cái vội của người mình",
      "image": "/image/ebooknb5.jpg",
      "category": "Văn hóa xã hội",
      "author": "Vương Trí Nhàn",
      "description": "Cuốn sách dựa hẳn vào những quan sát từ đời sống hàng ngày.",
      "pages": 346,
      "price": 63000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Chưa xác định"
    },
    {
      "id": "67d15",
      "title": "Combo ebook NNC Nguyễn Đình Tư: Khảo cứu về Nam Kỳ",
      "image": "/image/ebookcompo1.jpg",
      "category": "Lịch sử - Chính trị",
      "author": "Nguyễn Đình Tư",
      "description": "Đây là phần mô tả chi tiết sách...",
      "pages": 300,
      "price": 79000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Không có"
    },
    {
      "id": "67d16",
      "title": "Combo ebook Einstein",
      "image": "/image/ebookcompo2.jpg",
      "category": "Kinh tế",
      "author": "Nguyễn Văn A",
      "description": "Đây là phần mô tả chi tiết sách...",
      "pages": 300,
      "price": 158000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Không có"
    },
    {
      "id": "67d17",
      "title": "Combo ebook về Viết Content & \"Câu View\"",
      "image": "/image/ebookcompo3.jpg",
      "category": "Kinh tế",
      "author": "Nguyễn Văn A",
      "description": "Đây là phần mô tả chi tiết sách...",
      "pages": 300,
      "price": 88000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Không có"
    },
    {
      "id": "67d18",
      "title": "Combo ebook Tác giả Isabelle Muller",
      "image": "/image/ebookcompo4.jpg",
      "category": "Văn hóa xã hội",
      "author": "Isabelle Muller",
      "description": "Đây là phần mô tả chi tiết sách...",
      "pages": 300,
      "price": 166000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Không có"
    },
    {
      "id": "67d19",
      "title": "Combo ebook Giữ cho rừng mãi xanh",
      "image": "/image/ebookcompo5.jpg",
      "category": "Thiếu nhi",
      "author": "Nguyễn Văn A",
      "description": "Đây là phần mô tả chi tiết sách...",
      "pages": 300,
      "price": 54000,
      "discount": "15%",
      "stock": 50,
      "publishDate": "2024",
      "translator": "Không có"
    }
  ];

  // Bài 1: signal chứa toàn bộ danh sách sách (có thể lọc)
  allBooks = signal<Book[]>(this.books);

  // Bài 2: dữ liệu categories
  categories: any[] = [
    { name: 'TẤT CẢ EBOOK', icon: '' },
    { name: 'KGVH Hồ Chí Minh', icon: '/image/danhmuc1.png' },
    { name: 'Kinh tế', icon: '/image/danhmuc2.png' },
    { name: 'Văn hóa xã hội', icon: '/image/danhmuc3.png' },
    { name: 'Lịch sử - Chính trị', icon: '/image/danhmuc4.png' },
    { name: 'Sức khỏe & Cuộc sống', icon: '/image/danhmuc5.png' },
    { name: 'Giáo trình', icon: '/image/danhmuc6.png' },
    { name: 'Thiếu nhi', icon: '/image/danhmuc7.png' },
  ];

  getBooks(): Book[] {
    return this.books;
  }

  getCategories() {
    return this.categories;
  }

  // Bài 1: tìm kiếm qua service, cập nhật signal
  onSearch(query: string): void {
    const lower = query.toLowerCase();
    if (!lower.trim()) {
      this.allBooks.set(this.books);
    } else {
      this.allBooks.set(
        this.books.filter(
          (book) =>
            book.title?.toLowerCase().includes(lower) ||
            book.author?.toLowerCase().includes(lower)
        )
      );
    }
  }

  // Bài 2: lọc theo danh mục, cập nhật signal
  filterByCategory(categoryName: string): void {
    if (categoryName === 'TẤT CẢ EBOOK') {
      this.allBooks.set(this.books);
    } else {
      this.allBooks.set(
        this.books.filter((book) => book.category === categoryName)
      );
    }
  }
}
