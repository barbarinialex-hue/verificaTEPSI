/** Import del decoratore Component che definisce metadati per il componente root. */
import { Component } from '@angular/core';
/** Import dell'interfaccia Product per tipizzare la selezione e il binding. */
import { Product } from './product.model';
/** Import del componente figlio che mostra i dettagli del prodotto. */
import { ProductDetailComponent } from './product-detail.component';
/** Import del componente figlio che mostra la lista prodotti e il form. */
import { ProductListComponent } from './product-list.component';

/**
 * Componente root standalone che funge da orchestratore dell'app.
 * Gestisce lo stato selezionato e la comunicazione tra child component.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent, ProductDetailComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  /**
   * Stato opzionale del prodotto selezionato.
   * Questo valore viene passato tramite property binding a ProductDetailComponent.
   */
  selectedProduct?: Product;

  /**
   * Metodo invocato dal child tramite event binding.
   * Riceve un prodotto selezionato o null e aggiorna lo stato locale.
   */
  onProductSelected(product: Product | null): void {
    this.selectedProduct = product || undefined;
  }
}
