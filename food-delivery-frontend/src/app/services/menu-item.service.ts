import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MenuItem } from '../models/menu-item';

@Injectable({
  providedIn: 'root'
})
export class MenuItemService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  getMenuItemsByRestaurant(restaurantId: number): Observable<MenuItem[]> {
    return this.http.get<MenuItem[]>(`${this.apiUrl}/restaurants/${restaurantId}/items`);
  }

  addMenuItem(restaurantId: number, menuItem: MenuItem): Observable<MenuItem> {
    return this.http.post<MenuItem>(`${this.apiUrl}/restaurants/${restaurantId}/items`, menuItem);
  }

  updateMenuItem(itemId: number, menuItem: MenuItem): Observable<MenuItem> {
    return this.http.put<MenuItem>(`${this.apiUrl}/items/${itemId}`, menuItem);
  }

  deleteMenuItem(itemId: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/items/${itemId}`, { responseType: 'text' });
  }
}