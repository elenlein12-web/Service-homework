import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, switchMap, Observable } from 'rxjs';
import { ProductService, Product } from '../../services/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  providers: [ProductService],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsComponent {
  products$: Observable<Product[]>;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {
    this.products$ = this.route.queryParams.pipe(
      switchMap((params) => {
        const search = params['search']?.toLowerCase() || '';
        const category = params['category']?.toLowerCase() || '';

        return this.productService.getProducts().pipe(
          map((products) =>
            products.filter((product) => {
              const matchesSearch = product.name.toLowerCase().includes(search);
              const matchesCategory = category
                ? product.category.toLowerCase() === category
                : true;

              return matchesSearch && matchesCategory;
            })
          )
        );
      })
    );
  }
}