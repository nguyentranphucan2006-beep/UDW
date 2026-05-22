import { Component } from '@angular/core';
import { Book, books } from '../book-data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  items = [
    { image: '/image/carousel1.jpg' },
    { image: '/image/carousel2.jpg' },
    { image: '/image/carousel3.jpg' }
  ];

  books: Book[] = books;
  filteredBooks: Book[] = this.books;

  discountPrice(price: number, discount: string): number {
    return price - price * (parseFloat(discount) / 100);
  }

  bookImage(book: Book): string {
    return book.image.trim();
  }

  onSearch(query: string): void {
    const keyword = query.trim().toLowerCase();
    this.filteredBooks = keyword
      ? this.books.filter((book) => book.title.toLowerCase().includes(keyword))
      : this.books;
  }
}
