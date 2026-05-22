import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookService } from '../services/book.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  searching: string = '';

  constructor(private bookService: BookService) {}

  onSearch(): void {
    this.bookService.onSearch(this.searching);
  }
}
