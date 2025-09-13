import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule, IonicModule, HttpClientModule, FormsModule],
  templateUrl: './bookings.page.html',
  styleUrls: ['./bookings.page.scss'],
})
export class BookingsPage implements OnInit {
  bookings: any[] = [];
  filteredBookings: any[] = [];

  today: Date = new Date();
  selectedDate: Date = new Date();

  newBooking: any = {
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    table_id: null,
    date: '',
    time: '',
    people: 1,
  };

  constructor(private http: HttpClient, private alertCtrl: AlertController) {}

  ngOnInit() {
    console.log('[ngOnInit] Inizializzazione pagina bookings');
    this.loadBookings();
  }

  /** ---------------------- READ ---------------------- */
  loadBookings() {
    console.log('[loadBookings] Chiamata backend...');
    // this.http.get<any[]>('http://localhost:3000/bookings').subscribe({

    this.http.get<any[]>('http://192.168.1.99:3000/bookings').subscribe({
      next: (data) => {
        console.log('[loadBookings] Prenotazioni ricevute:', data);
        this.bookings = data;
        this.filterBookingsByDate(this.selectedDate);
      },
      error: (err) => console.error('[loadBookings] Errore caricamento', err),
    });
  }

  /** ---------------------- FILTER ---------------------- */
  changeDate(date: Date) {
    console.log('[changeDate] Data selezionata:', date.toDateString());
    this.selectedDate = date;
    this.filterBookingsByDate(this.selectedDate);
  }

  filterBookingsByDate(date: Date) {
    const selectedYear = date.getFullYear();
    const selectedMonth = date.getMonth();
    const selectedDay = date.getDate();

    console.log('[filterBookingsByDate] Filtrando per:', selectedYear, selectedMonth + 1, selectedDay);

    this.filteredBookings = this.bookings.filter((b) => {
      if (!b.date) return false;

      const bookingDate = new Date(b.date);
      if (isNaN(bookingDate.getTime())) {
        console.warn('[filterBookingsByDate] Data prenotazione non valida:', b.date);
        return false;
      }

      const match =
        bookingDate.getFullYear() === selectedYear &&
        bookingDate.getMonth() === selectedMonth &&
        bookingDate.getDate() === selectedDay;

      console.log(`[filterBookingsByDate] Prenotazione: ${b.customer_name}, data=${bookingDate.toLocaleString()}, match=${match}`);
      return match;
    });

    console.log('[filterBookingsByDate] Prenotazioni filtrate:', this.filteredBookings);
  }

  getPreviousDays(count: number): Date[] {
    const days: Date[] = [];
    for (let i = count; i >= 1; i--) {
      const d = new Date(this.today);
      d.setDate(d.getDate() - i);
      days.push(d);
    }
    return days;
  }

  getNextDays(count: number): Date[] {
    const days: Date[] = [];
    for (let i = 1; i <= count; i++) {
      const d = new Date(this.today);
      d.setDate(d.getDate() + i);
      days.push(d);
    }
    return days;
  }

  /** ---------------------- CREATE ---------------------- */
  createBooking() {
    this.http.post('http://localhost:3000/api/bookings', this.newBooking).subscribe({
      next: (res: any) => {
        console.log('Prenotazione creata', res);
        this.newBooking = { customer_name: '', customer_email: '', customer_phone: '', table_id: null, date: '', time: '', people: 1 };
        this.loadBookings();
      },
      error: (err) => console.error('Errore creazione', err),
    });
  }

  /** ---------------------- UPDATE ---------------------- */
  updateBooking(booking: any) {
    this.http.put(`http://localhost:3000/api/bookings/${booking.id}`, booking).subscribe({
      next: (res) => {
        console.log('Prenotazione aggiornata', res);
        this.loadBookings();
      },
      error: (err) => console.error('Errore aggiornamento', err),
    });
  }

  /** ---------------------- DELETE ---------------------- */
  async deleteBooking(booking: any) {
    const alert = await this.alertCtrl.create({
      header: 'Conferma',
      message: `Vuoi cancellare la prenotazione di ${booking.customer_name}?`,
      buttons: [
        { text: 'Annulla', role: 'cancel' },
        {
          text: 'Conferma',
          handler: () => {
            this.http.delete(`http://localhost:3000/api/bookings/${booking.id}`).subscribe({
              next: () => {
                console.log('Prenotazione eliminata');
                this.loadBookings();
              },
              error: (err) => console.error('Errore eliminazione', err),
            });
          },
        },
      ],
    });

    await alert.present();
  }
}
