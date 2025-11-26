import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RestaurantService } from '../../services/restaurant.service';
import { Restaurant } from '../../models/restaurant';

@Component({
  selector: 'app-add-restaurant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-restaurant.component.html',
  styleUrls: ['./add-restaurant.component.css']
})
export class AddRestaurantComponent {
  restaurant: Restaurant = {
    name: '',
    address: '',
    cuisine: '',
    imageUrl: ''
  };

  submitted = false;
  error = '';

  constructor(
    private restaurantService: RestaurantService,
    private router: Router
  ) { }

  onSubmit(): void {
    if (this.validateForm()) {
      this.restaurantService.addRestaurant(this.restaurant).subscribe({
        next: (data) => {
          console.log('Restaurant added successfully:', data);
          this.submitted = true;
          // Redirect to restaurant list after 2 seconds
          setTimeout(() => {
            this.router.navigate(['/restaurants']);
          }, 2000);
        },
        error: (err) => {
          this.error = 'Failed to add restaurant. Please try again.';
          console.error('Error adding restaurant:', err);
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
    this.router.navigate(['/restaurants']);
  }
}