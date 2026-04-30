/**
 * Interfaccia tipizzata che descrive la forma dei dati prodotto.
 * Usata per assicurare coerenza dei campi in tutti i componenti dell'app.
 */
export interface Product {
  /** Nome visualizzato in lista e dettaglio. */
  name: string;
  /** Prezzo numerico usato per la formattazione nella vista. */
  price: number;
  /** Descrizione testuale del prodotto. */
  description: string;
}
