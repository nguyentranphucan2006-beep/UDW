import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  @Output() searchEvent = new EventEmitter<string>();
  searching = '';

  onSearch(): void {
    this.searchEvent.emit(this.searching.trim());
  }
}
