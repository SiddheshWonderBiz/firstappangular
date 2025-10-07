import { Injectable } from '@angular/core';
import { House } from '../interface/house';

@Injectable({
  providedIn: 'root'
})
export class HouseService {
  // Service to fetch house data from a backend API
 private url = 'http://localhost:3000/locations';
  constructor() { }
  // Fetch all houses
  async getHouses(): Promise<House[]> {
    const data = await fetch(this.url);
    return data.json();
  }
  // Fetch a single house by ID
  async getHouseById(id: number): Promise<House | undefined> {
   const data = await fetch(`${this.url}/${id}`);
    return data.json();
  }

}
