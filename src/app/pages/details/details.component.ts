import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HouseService } from '../../services/house.service';
import { House } from '../../interface/house';
import { ContactComponent } from '../contact/contact.component';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, ContactComponent],
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss'],
})
export class DetailsComponent implements OnInit {
  houseId!: string;
  house?: House;
  isInterested: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private houseService: HouseService
  ) {}

  async ngOnInit() {
    // Subscribe to route parameters
    this.route.paramMap.subscribe(async (params) => {
      this.houseId = params.get('id') || '';

      // Wait for the async function to complete
      this.house = await this.houseService.getHouseById(Number(this.houseId));
    });
  }
  // Toggle interest state
  toggleInterest() {
    this.isInterested = !this.isInterested;
  }
}
