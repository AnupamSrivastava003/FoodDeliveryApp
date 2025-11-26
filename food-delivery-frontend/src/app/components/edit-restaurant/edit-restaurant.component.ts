import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RestaurantService } from '../../services/restaurant.service';
import { Restaurant } from '../../models/restaurant';

@Component({
  selector: 'app-edit-restaurant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-restaurant.component.html',
  styleUrls: ['./edit-restaurant.component.css']
})
export class EditRestaurantComponent implements OnInit {
  restaurant: Restaurant = {
    name: '',
    address: '',
    cuisine: '',
    imageUrl: ''
  };

  loading: boolean = true;
  submitted: boolean = false;
  error: string = '';
  restaurantId: number = 0;

  constructor(
    private restaurantService: RestaurantService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.restaurantId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadRestaurant();
  }

  loadRestaurant(): void {
    this.restaurantService.getRestaurantById(this.restaurantId).subscribe({
      next: (data) => {
        this.restaurant = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load restaurant data.';
        this.loading = false;
        console.error('Error loading restaurant:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.validateForm()) {
      this.restaurantService.updateRestaurant(this.restaurantId, this.restaurant).subscribe({
        next: (data) => {
          console.log('Restaurant updated successfully:', data);
          this.submitted = true;
          // Redirect to detail page after 2 seconds
          setTimeout(() => {
            this.router.navigate(['/restaurant', this.restaurantId]);
          }, 2000);
        },
        error: (err) => {
          this.error = 'Failed to update restaurant. Please try again.';
          console.error('Error updating restaurant:', err);
        }
      });
    }
  }

  validateForm(): boolean {
    if (!this.restaurant.name || !this.restaurant.address || 
        !this.restaurant.cuisine || !this.restaurant.imageUrl) {
      this.error = 'All fields are required!';
      return false;
    }
    this.error = '';
    return true;
  }

  cancel(): void {
    this.router.navigate(['/restaurant', this.restaurantId]);
  }
}