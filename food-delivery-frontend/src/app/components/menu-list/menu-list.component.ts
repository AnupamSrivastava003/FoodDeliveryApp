import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MenuItemService } from '../../services/menu-item.service';
import { RestaurantService } from '../../services/restaurant.service';
import { MenuItem } from '../../models/menu-item';
import { Restaurant } from '../../models/restaurant';

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './menu-list.component.html',
  styleUrls: ['./menu-list.component.css']
})
export class MenuListComponent implements OnInit {
  menuItems: MenuItem[] = [];
  restaurant: Restaurant | null = null;
  restaurantId: number = 0;
  loading: boolean = true;
  error: string = '';

  constructor(
    private menuItemService: MenuItemService,
    private restaurantService: RestaurantService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.restaurantId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadRestaurant();
    this.loadMenuItems();
  }

  loadRestaurant(): void {
    this.restaurantService.getRestaurantById(this.restaurantId).subscribe({
      next: (data) => {
        this.restaurant = data;
      },
      error: (err) => {
        console.error('Error loading restaurant:', err);
      }
    });
  }

  loadMenuItems(): void {
    this.loading = true;
    this.menuItemService.getMenuItemsByRestaurant(this.restaurantId).subscribe({
      next: (data) => {
        this.menuItems = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load menu items.';
        this.loading = false;
        console.error('Error loading menu items:', err);
      }
    });
  }

  deleteMenuItem(itemId: number | undefined): void {
    if (itemId && confirm('Are you sure you want to delete this menu item?')) {
      this.menuItemService.deleteMenuItem(itemId).subscribe({
        next: () => {
          this.menuItems = this.menuItems.filter(item => item.id !== itemId);
          console.log('Menu item deleted successfully');
        },
        error: (err) => {
          this.error = 'Failed to delete menu item.';
          console.error('Error deleting menu item:', err);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/restaurants']);
  }

  addMenuItem(): void {
    this.router.navigate(['/add-menu-item', this.restaurantId]);
  }

  editMenuItem(itemId: number | undefined): void {
    if (itemId) {
      this.router.navigate(['/edit-menu-item', itemId], {
        queryParams: { restaurantId: this.restaurantId }
      });
    }
  }
}