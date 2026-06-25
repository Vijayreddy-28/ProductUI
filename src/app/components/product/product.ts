import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product, ProductService } from '../../services/product';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
})
export class ProductComponent implements OnInit {
  products: Product[] = [];

  product: Product = {
    name: '',
    price: 0,
  };

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe((data) => {
      this.products = data;
    });
  }

  saveProduct() {
    this.productService.addProduct(this.product).subscribe(() => {
      this.product = { name: '', price: 0 };
      this.loadProducts();
    });
  }
}
