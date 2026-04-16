import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from './product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  @Output() productSelected = new EventEmitter<Product | null>();

  products: Product[] = [
    {
      name: 'Tech Gadget Pro',
      price: 199.99,
      description: 'Cuffie wireless con audio cristallino e cancellazione rumore.'
    },
    {
      name: 'Smart Home Hub',
      price: 89.9,
      description: 'Controlla luci, prese e dispositivi smart da una sola app.'
    },
    {
      name: 'Power Bank XL',
      price: 49.5,
      description: 'Batteria esterna ad alta capacità per ricariche veloci in mobilità.'
    },
    {
      name: 'Mini Drone',
      price: 129.0,
      description: 'Drone compatto con videocamera HD e controllo intuitivo.'
    },
    {
      name: 'Smartwatch Active',
      price: 149.99,
      description: 'Monitora l’attività, il sonno e ricevi notifiche direttamente al polso.'
    }
  ];

  selectedProduct?: Product;

  newProduct: Product = {
    name: '',
    price: 0,
    description: ''
  };

  selectProduct(product: Product): void {
    this.selectedProduct = product;
    this.productSelected.emit(product);
  }

  deleteProduct(product: Product): void {
    this.products = this.products.filter((item) => item !== product);

    if (this.selectedProduct === product) {
      this.selectedProduct = undefined;
      this.productSelected.emit(null);
    }
  }

  addProduct(): void {
    const name = this.newProduct.name.trim();
    const description = this.newProduct.description.trim();
    const price = Number(this.newProduct.price);

    if (!name || !description || price <= 0) {
      return;
    }

    this.products.push({
      name,
      price,
      description
    });

    this.newProduct = {
      name: '',
      price: 0,
      description: ''
    };
  }
}
