import { Component } from '@angular/core';
import { Product } from './product.model';
import { ProductDetailComponent } from './product-detail.component';
import { ProductListComponent } from './product-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent, ProductDetailComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  selectedProduct?: Product;

  onProductSelected(product: Product | null): void {
    this.selectedProduct = product || undefined;
  }
}
