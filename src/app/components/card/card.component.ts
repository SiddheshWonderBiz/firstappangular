import { Component, Input } from '@angular/core';
import { House } from '../../interface/house';
import { CommonModule } from '@angular/common';

// CardComponent displays information about a house using the House interface
@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {

  // Input property to receive house data from parent component (Home)
  @Input() house!: House;
}
