import { Injectable } from '@angular/core';

export interface Dish {
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class MenuData {
  private dishes: Dish[] = [
    { name: 'Cheese Burger', category: 'Burgers', description: 'Juicy Mayo with cheese', price: 5.99, image: 'assets/burger.jpg' },
    { name: 'Pepperoni Pizza', category: 'Pizzas', description: 'Classic pizza with pepperoni', price: 8.99, image: 'assets/pizza.jpg' },
    { name: 'Golden Fries', category: 'French Fries', description: 'Crispy fries', price: 2.99, image: 'assets/fries.jpg' },
    { name: 'Cola', category: 'Drinks', description: 'Refreshing soft drink', price: 1.5, image: 'assets/cola.jpg' }
  ];

  getAllDishes() { return this.dishes; }
  getDishesByCategory(cat: string) { return this.dishes.filter(d => d.category === cat); }
}
