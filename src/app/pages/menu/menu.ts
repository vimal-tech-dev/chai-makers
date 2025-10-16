import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuData, Dish } from '../../services/menu-data';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.scss']
})
export class Menu {
  dishes: Dish[] = [];
  categories = ['Burgers', 'Pizzas', 'Sides', 'Drinks'];
  filter = '';
  constructor(private menu: MenuData) {
    this.dishes = menu.getAllDishes();
  }

  filteredDishes() {
    return this.filter ? this.menu.getDishesByCategory(this.filter) : this.dishes;
  }
}
