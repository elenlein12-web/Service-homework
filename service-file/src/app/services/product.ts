import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private productsSubject = new BehaviorSubject<Product[]>([
    {
      id: 1,
      name: 'iPhone 15',
      category: 'electronics',
      price: 1200,
      description: 'Modern smartphone with a great camera.',
    },
    {
      id: 2,
      name: 'Samsung Phone',
      category: 'electronics',
      price: 900,
      description: 'Android phone with strong battery life.',
    },
    {
      id: 3,
      name: 'Nike Shoes',
      category: 'clothes',
      price: 150,
      description: 'Comfortable sport shoes.',
    },
    {
      id: 4,
      name: 'Laptop Lenovo',
      category: 'electronics',
      price: 1000,
      description: 'Good laptop for studying and coding.',
    },
    {
      id: 5,
      name: 'T-Shirt',
      category: 'clothes',
      price: 40,
      description: 'Simple cotton T-shirt.',
    },
  ]);

  getProducts(): Observable<Product[]> {
    return this.productsSubject.asObservable();
  }

  getProductById(id: number): Observable<Product | undefined> {
    return this.productsSubject.pipe(
      map((products) => products.find((product) => product.id === id))
    );
  }
}