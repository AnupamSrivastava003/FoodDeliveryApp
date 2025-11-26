import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuItemService } from '../../services/menu-item.service';
import { RestaurantService } from '../../services/restaurant.service';
import { MenuItem } from '../../models/menu-item';
import { Restaurant } from '../../models/restaurant';

@Component({
  selector: 'app-add-menu-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-menu-item.component.html',
  styleUrls: ['./add-menu-item.component.css']
})
export class AddMenuItemComponent implements OnInit {
  menuItem: MenuItem = {
    name: '',
    price: 0,
    veg: true
  };

  restaurant: Restaurant | null = null;
  restaurantId: number = 0;
  submitted: boolean = false;
  error: string = '';
  loading: boolean = true;

  constructor(
    private menuItemService: MenuItemService,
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
        this.error = 'Failed to load restaurant details.';
        this.loading = false;
        console.error('Error loading restaurant:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.validateForm()) {
      this.menuItemService.addMenuItem(this.restaurantId, this.menuItem).subscribe({
        next: (data) => {
          console.log('Menu item added successfully:', data);
          this.submitted = true;
          setTimeout(() => {
            this.router.navigate(['/menu', this.restaurantId]);
          }, 2000);
        },
        error: (err) => {
          this.error = 'Failed to add menu item. Please try again.';
          console.error('Error adding menu item:', err);
        }
      });
    }
  }

  validateForm(): boolean {
    if (!this.menuItem.name || this.menuItem.price <= 0) {
      this.error = 'Please provide valid item name and price!';
      return false;
    }
    this.error = '';
    return true;
  }

  cancel(): void {
    this.router.navigate(['/menu', this.restaurantId]);
  }
}