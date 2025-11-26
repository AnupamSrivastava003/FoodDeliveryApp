import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RestaurantService } from '../../services/restaurant.service';
import { Restaurant } from '../../models/restaurant';

import { Router } from '@angular/router';

import { TokenStorageService } from '../../core/token-storage.service';

@Component({
  selector: 'app-restaurant-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './restaurant-list.component.html',
  styleUrls: ['./restaurant-list.component.css']
})
export class RestaurantListComponent implements OnInit {
  restaurants: Restaurant[] = [];
  filteredRestaurants: Restaurant[] = [];
  loading: boolean = true;
  error: string = '';

  // Search and Filter
  searchTerm: string = '';
  selectedCuisine: string = '';
  cuisineTypes: string[] = [];

  constructor(
    private tokenStorage: TokenStorageService,
    private router: Router,
    private restaurantService: RestaurantService) { }


  ngOnInit(): void {
    this.loadRestaurants();
  }

  loadRestaurants(): void {
    this.loading = true;
    this.restaurantService.getAllRestaurants().subscribe({
      next: (data) => {
        this.restaurants = data;
        this.filteredRestaurants = data;
        this.extractCuisineTypes();
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load restaurants. Please try again later.';
        this.loading = false;
        console.error('Error fetching restaurants:', err);
      }
    });
  }

  extractCuisineTypes(): void {
    const cuisines = this.restaurants.map(r => r.cuisine);
    this.cuisineTypes = [...new Set(cuisines)].sort();
  }

  applyFilters(): void {
    this.filteredRestaurants = this.restaurants.filter(restaurant => {
      const matchesSearch = restaurant.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        restaurant.address.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCuisine = !this.selectedCuisine || restaurant.cuisine === this.selectedCuisine;

      return matchesSearch && matchesCuisine;
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onCuisineChange(): void {
    this.applyFilters();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCuisine = '';
    this.filteredRestaurants = this.restaurants;
  }

  logout() {
    this.tokenStorage.logout();
    this.router.navigate(['/login']);
  }

  deleteRestaurant(event: Event, id: number | undefined): void {
    event.stopPropagation();
    
    if (id && confirm('Are you sure you want to delete this restaurant?')) {
      this.restaurantService.deleteRestaurant(id).subscribe({
        next: () => {
          console.log('Restaurant deleted successfully');
          this.restaurants = this.restaurants.filter(r => r.id !== id);
          this.filteredRestaurants = this.filteredRestaurants.filter(r => r.id !== id);
          this.extractCuisineTypes();
        },
        error: (err) => {
          this.error = 'Failed to delete restaurant.';
          console.error('Error deleting restaurant:', err);
        }
      });
    }
  }


}