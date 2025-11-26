import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuItemService } from '../../services/menu-item.service';
import { MenuItem } from '../../models/menu-item';

@Component({
  selector: 'app-edit-menu-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-menu-item.component.html',
  styleUrls: ['./edit-menu-item.component.css']
})
export class EditMenuItemComponent implements OnInit {
  menuItem: MenuItem = {
    name: '',
    price: 0,
    veg: true
  };

  itemId: number = 0;
  restaurantId: number = 0;
  submitted: boolean = false;
  error: string = '';
  loading: boolean = true;

  constructor(
    private menuItemService: MenuItemService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.itemId = Number(this.route.snapshot.paramMap.get('itemId'));
    this.loadMenuItem();
  }

  loadMenuItem(): void {
    // We need to get the menu item details
    // Since we don't have a getById endpoint, we'll need to extract restaurantId from the menu item
    // For now, let's assume we pass restaurantId through navigation state or query params
    
    this.route.queryParams.subscribe(params => {
      this.restaurantId = Number(params['restaurantId']);
      
      if (this.restaurantId) {
        this.menuItemService.getMenuItemsByRestaurant(this.restaurantId).subscribe({
          next: (items) => {
            const item = items.find(i => i.id === this.itemId);
            if (item) {
              this.menuItem = { ...item };
              this.loading = false;
            } else {
              this.error = 'Menu item not found.';
              this.loading = false;
            }
          },
          error: (err) => {
            this.error = 'Failed to load menu item.';
            this.loading = false;
            console.error('Error loading menu item:', err);
          }
        });
      }
    });
  }

  onSubmit(): void {
    if (this.validateForm()) {
      this.menuItemService.updateMenuItem(this.itemId, this.menuItem).subscribe({
        next: (data) => {
          console.log('Menu item updated successfully:', data);
          this.submitted = true;
          setTimeout(() => {
            this.router.navigate(['/menu', this.restaurantId]);
          }, 2000);
        },
        error: (err) => {
          this.error = 'Failed to update menu item. Please try again.';
          console.error('Error updating menu item:', err);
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