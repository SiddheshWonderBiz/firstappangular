import { Component, OnInit } from '@angular/core';
import { HouseService } from '../../services/house.service';
import { House } from '../../interface/house';
import { CardComponent } from '../../components/card/card.component';
import { SearchComponent } from '../../components/search/search.component';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

// HomeComponent displays a list of houses and provides search functionality.
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, SearchComponent, CardComponent,RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  houses: House[] = []; // All houses fetched from the service
  filteredHouses: House[] = []; // Houses filtered by search term

  constructor(private houseService: HouseService) {}

  // Fetch houses on component initialization
  async ngOnInit() {
    this.houses = await this.houseService.getHouses();
    this.filteredHouses = this.houses;
  }

  // Filter houses based on the search term
  onSearch(term: string) {
    const lower = term.toLowerCase().trim();

    if (!lower) {
      this.filteredHouses = this.houses;
      return;
    }

    this.filteredHouses = this.houses.filter(h =>
      h.name.toLowerCase().includes(lower) ||
      h.city.toLowerCase().includes(lower) ||
      h.state.toLowerCase().includes(lower) ||
      h.id.toString() === lower
    );
  }
}
