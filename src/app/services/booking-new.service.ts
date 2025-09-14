import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BookingNew {
  table_id?: number | null;
  customer_name: string;
  customer_email: string;
  customer_phone: number | string;
  date: string;  // YYYY-MM-DD
  time: string;  // HH:mm:ss
  people: number;
}

@Injectable({
  providedIn: 'root'
})
export class BookingNewService {
  private apiUrl = 'http://localhost:3000/bookings'; // Aggiorna con il tuo endpoint backend

  constructor(private http: HttpClient) {}

  /**
   * Ottieni tutte le prenotazioni
   */
  getBookings(): Observable<BookingNew[]> {
    return this.http.get<BookingNew[]>(this.apiUrl);
  }

  /**
   * Crea una nuova prenotazione
   * @param booking oggetto Booking completo
   */
  createBooking(booking: BookingNew): Observable<BookingNew> {
    console.log('🆕 [BookingService] Creazione prenotazione:', booking);
    return this.http.post<BookingNew>(this.apiUrl, booking);
  }

  /**
   * Opzionale: puoi aggiungere altri metodi CRUD come updateBooking, deleteBooking
   */

  // Esempio: elimina prenotazione
  deleteBooking(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Esempio: aggiorna prenotazione
  updateBooking(id: number, booking: Partial<BookingNew>): Observable<BookingNew> {
    return this.http.put<BookingNew>(`${this.apiUrl}/${id}`, booking);
  }
}
