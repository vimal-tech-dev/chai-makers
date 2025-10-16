import { Injectable } from '@angular/core';

export interface Dish {
  name: string;
  category: string;
  description: string;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class MenuData {
  private dishes: Dish[] = [
    { name: 'Cheese Burger', category: 'Burgers', description: 'Juicy Mayo with cheese', image: 'assets/burger.jpg' },
    { name: 'Pepperoni Pizza', category: 'Pizzas', description: 'Classic pizza with pepperoni', image: 'assets/pizza.jpg' },
    { name: 'Golden Fries', category: 'Sides', description: 'Crispy fries', image: 'assets/french-fries.jpg' },
    { name: 'Coca-Cola', category: 'Drinks', description: 'Refreshing soft drink', image: 'assets/coca-cola.jpg' }
  ];

  getAllDishes() { return this.dishes; }
  getDishesByCategory(cat: string) { return this.dishes.filter(d => d.category === cat); }
}
