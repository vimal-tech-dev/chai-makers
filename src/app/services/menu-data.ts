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
    // Teas Section //
    { name: 'Chai Spot', category: 'Hot Drinks', description: 'Tea-rrific times ahead', image: 'assets/tea/chai-1.png' },
    { name: 'National', category: 'Hot Drinks', description: 'Chai Day', image: 'assets/tea/chai-2.png' },
    { name: 'Magical key', category: 'Hot Drinks', description: 'To the vault of Brain', image: 'assets/tea/chai-3.png' },
    // Burger Section //
    { name: 'Cheese Burger', category: 'Burgers', description: 'Juicy Mayo with cheese', image: 'assets/burger/burger-1.jpg' },
    { name: 'Veggie Burger', category: 'Burgers', description: 'Veggie with cheese slice', image: 'assets/burger/burger-2.jpg' },
    // Pizza Section //
    { name: 'Pepperoni Pizza', category: 'Pizzas', description: 'Classic pizza with pepperoni', image: 'assets/pizza/pizza-1.jpg' },
    { name: 'Cheesy Pizza', category: 'Pizzas', description: 'Olives bell peppers', image: 'assets/pizza/pizza-2.jpg' },
    { name: 'Tomatoes Pizza', category: 'Pizzas', description: 'Slices bell peppers', image: 'assets/pizza/pizza-3.jpg' },
    // French Fires Section //
    { name: 'French Fries', category: 'Sides', description: 'Crispy fries', image: 'assets/french-fries/french-fries-1.jpg' },
    { name: 'French Fries', category: 'Sides', description: 'Spicy fries', image: 'assets/french-fries/french-fries-2.jpg' },
    { name: 'French Fries', category: 'Sides', description: 'Raw fries', image: 'assets/french-fries/french-fries-3.jpg' },
    { name: 'French Fries', category: 'Sides', description: 'Salted fries', image: 'assets/french-fries/french-fries-4.jpg' },
    // Cold Drinks Section //
    { name: 'Cold Drinks', category: 'Cold Drinks', description: 'Cold-Coffee', image: 'assets/drinks/cold-coffee.jpg' },
    { name: 'Cold Drinks', category: 'Cold Drinks', description: 'Coca-Cola', image: 'assets/drinks/coca-cola.jpg' },
    { name: 'Cold Drinks', category: 'Cold Drinks', description: 'Tangy to sour drink', image: 'assets/drinks/orange.jpg' },
    { name: 'Cold Drinks', category: 'Cold Drinks', description: 'Refreshing soft drink', image: 'assets/drinks/lemon.jpg' }
  ];

  getAllDishes() { return this.dishes; }
  getDishesByCategory(cat: string) { return this.dishes.filter(d => d.category === cat); }
}
