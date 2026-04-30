/** Import del modulo CommonModule per poter usare direttive comuni nel template. */
import { CommonModule } from '@angular/common';
/** Import dei decorator Component e Input per il componente figlio e il binding di input. */
import { Component, Input } from '@angular/core';
/** Import dell'interfaccia Product per tipizzare il prodotto ricevuto dal parent. */
import { Product } from './product.model';

/**
 * Componente standalone che visualizza i dettagli del prodotto selezionato.
 * Riceve i dati tramite @Input() dal componente parent AppComponent.
 */
@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent {
  /**
   * Input che riceve un prodotto opzionale dal componente parent.
   * Se product è undefined, il template mostra lo stato 'noProduct'.
   */
  @Input() product?: Product;
}
