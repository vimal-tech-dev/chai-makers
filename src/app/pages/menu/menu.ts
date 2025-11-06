import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuData, Dish } from '../../services/menu-data';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.scss']
})
export class Menu {
  dishes: Dish[] = [];
  categories = ['Hot Drinks','Burgers', 'Pizzas', 'Sides', 'Cold Drinks'];
  filter = '';

  constructor(
    private menu: MenuData,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.dishes = menu.getAllDishes();

    // Listen for query params (e.g., ?category=Burgers)
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.filter = params['category'];
      } else {
        this.filter = '';
      }
    });
  }

  filteredDishes() {
    return this.filter ? this.menu.getDishesByCategory(this.filter) : this.dishes;
  }

  clearFilter() {
    this.filter = '';
    this.router.navigate(['/menu']);
  }
}
