import { Component, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';
import { BookService } from '../services/book.service';
import { Book } from '../interfaces/book';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgClass],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  // Carousel
  items = [
    { image: '/image/carousel1.jpg' },
    { image: '/image/carousel2.jpg' },
    { image: '/image/carousel3.jpg' },
  ];

  // Bài 2: categories & selected
  categories: any[] = [];
  selectedCategory: string = 'TẤT CẢ EBOOK';

  constructor(public bookService: BookService) {}

  ngOnInit(): void {
    this.categories = this.bookService.getCategories();
  }

  // Bài 1: lấy signal allBooks từ service (dùng trong template)
  get allBooks() {
    return this.bookService.allBooks;
  }

  // Bài 2: chọn danh mục → lọc sách qua service
  selectCategory(categoryName: string): void {
    this.selectedCategory = categoryName;
    this.bookService.filterByCategory(categoryName);
  }

  discountPrice(price: number, discount: string): number {
    return price - price * (parseFloat(discount) / 100);
  }

  bookImage(book: Book): string {
    return book.image.trim();
  }
}
