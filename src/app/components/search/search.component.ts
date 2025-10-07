import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// SearchComponent allows users to input a search term and emits the value to parent components.
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent {
  // Holds the current value of the search input
  searchTerm: string = '';

  // Emits the search term whenever a search is performed
  @Output() searchChange = new EventEmitter<string>();

  // Called when the user triggers a search action
  onSearch() {
    this.searchChange.emit(this.searchTerm);
  }
}
