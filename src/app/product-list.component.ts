/**
 * Import del modulo CommonModule per direttive comuni come *ngIf e *ngFor.
 * Queste direttive sono necessarie per la logica condizionale e iterativa nel template.
 */
import { CommonModule } from '@angular/common';
/**
 * Import del componente, dell'emitter ed del decorator Output.
 * Questi elementi sono necessari per esporre eventi custom verso il componente parent.
 */
import { Component, EventEmitter, Output } from '@angular/core';
/**
 * Import di FormsModule per abilitare ngModel e la gestione dei form template-driven.
 * Senza FormsModule il two-way binding non funzionerebbe.
 */
import { FormsModule } from '@angular/forms';
/**
 * Import dell'interfaccia Product che tipizza ogni prodotto.
 * La tipizzazione migliora l'affidabilità dei metodi e delle proprietà dati.
 */
import { Product } from './product.model';

/**
 * Componente standalone che gestisce l'elenco prodotti, l'aggiunta e la selezione.
 * È responsabile della logica della lista e del binding verso il parent.
 */
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  /**
   * Output event che emette un prodotto selezionato o null al componente parent.
   * Questo è un esempio di comunicazione child-to-parent basata sul pattern EventEmitter.
   */
  @Output() productSelected = new EventEmitter<Product | null>();

  /**
   * Elenco statico di prodotti iniziali.
   * Il template usa *ngFor per creare dinamicamente una card per ogni elemento.
   */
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

  /**
   * Prodotto attualmente selezionato nella lista.
   * Viene confrontato con ogni elemento in *ngFor per applicare la classe attiva.
   */
  selectedProduct?: Product;

  /**
   * Modello dati associato al form di aggiunta prodotto.
   * Il two-way binding [(ngModel)] scrive automaticamente su questa proprietà.
   */
  newProduct: Product = {
    name: '',
    price: 0,
    description: ''
  };

  /**
   * Seleziona un prodotto e notifica il parent.
   * L'evento viene emesso tramite productSelected.emit(product).
   */
  selectProduct(product: Product): void {
    this.selectedProduct = product;
    this.productSelected.emit(product);
  }

  /**
   * Rimuove un prodotto dall'array products.
   * Viene usato filter per creare un nuovo array, favorendo il change detection.
   */
  deleteProduct(product: Product): void {
    this.products = this.products.filter((item) => item !== product);

    /**
     * Se il prodotto eliminato era quello selezionato, resettalo e notifica il parent con null.
     */
    if (this.selectedProduct === product) {
      this.selectedProduct = undefined;
      this.productSelected.emit(null);
    }
  }

  /**
   * Aggiunge un nuovo prodotto alla lista quando il form viene inviato.
   * Questa funzione è collegata al template tramite (ngSubmit) per intercettare l'evento submit.
   */
  addProduct(): void {
    const name = this.newProduct.name.trim();
    const description = this.newProduct.description.trim();
    const price = Number(this.newProduct.price);

    /**
     * Validazione dettagliata lato componente: assicura che i campi non siano vuoti
     * e che il prezzo sia un numero positivo prima di modificare lo stato.
     */
    if (!name || !description || price <= 0) {
      return;
    }

    this.products.push({
      name,
      price,
      description
    });

    /**
     * Reset del modello del form dopo l'aggiunta.
     * Il Two-Way Binding ripulisce automaticamente gli input dell'utente.
     */
    this.newProduct = {
      name: '',
      price: 0,
      description: ''
    };
  }
}
