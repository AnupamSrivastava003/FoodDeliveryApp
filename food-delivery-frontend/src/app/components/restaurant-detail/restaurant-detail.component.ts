import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { RestaurantService } from '../../services/restaurant.service';
import { Restaurant } from '../../models/restaurant';

@Component({
  selector: 'app-restaurant-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './restaurant-detail.component.html',
  styleUrls: ['./restaurant-detail.component.css']
})
export class RestaurantDetailComponent implements OnInit {
  restaurant: Restaurant | null = null;
  loading: boolean = true;
  error: string = '';

  constructor(
    private restaurantService: RestaurantService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getRestaurantDetails();
  }

  getRestaurantDetails(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    
    if (id) {
      this.restaurantService.getRestaurantById(id).subscribe({
        next: (data) => {
          this.restaurant = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load restaurant details.';
          this.loading = false;
          console.error('Error fetching restaurant:', err);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/restaurants']);
  }

  editRestaurant(): void {
    if (this.restaurant?.id) {
      this.router.navigate(['/edit-restaurant', this.restaurant.id]);
    }
  }

  deleteRestaurant(): void {
  if (this.restaurant?.id && confirm('Are you sure you want to delete this restaurant?')) {
    this.restaurantService.deleteRestaurant(this.restaurant.id).subscribe({
      next: () => {
        console.log('Restaurant deleted successfully');
        this.router.navigate(['/restaurants']);
      },
      error: (err) => {
        this.error = 'Failed to delete restaurant.';
        console.error('Error deleting restaurant:', err);
      }
    });
  }
}
}