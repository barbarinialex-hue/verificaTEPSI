/** Import del decoratore NgModule per definire il modulo root dell'applicazione Angular. */
import { NgModule } from '@angular/core';
/** BrowserModule fornisce i servizi necessari al bootstrap e al rendering nel browser. */
import { BrowserModule } from '@angular/platform-browser';
/** AppComponent è il componente root che contiene la struttura principale dell'app. */
import { AppComponent } from './app.component';
/** ProductListComponent gestisce la lista dei prodotti e il form di aggiunta. */
import { ProductListComponent } from './product-list.component';
/** ProductDetailComponent mostra il dettaglio del prodotto selezionato. */
import { ProductDetailComponent } from './product-detail.component';

/**
 * Modulo radice che importa i componenti standalone e avvia il bootstrap della app.
 * Anche se i componenti sono standalone, AppModule è ancora valido per il bootstrap
delegato nel main.ts del progetto.
 */
@NgModule({
  imports: [BrowserModule, AppComponent, ProductListComponent, ProductDetailComponent],
  bootstrap: [AppComponent]
})
export class AppModule {}
