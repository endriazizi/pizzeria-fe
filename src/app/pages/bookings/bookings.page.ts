import { Component, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking.service';
import { IonHeader, IonToolbar, IonLabel } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule, // <-- qui
    IonicModule,
  ],
  templateUrl: './bookings.page.html',
  styleUrls: ['./bookings.page.scss'],
})
export class BookingsPage implements OnInit {


onClickTest() { console.log('✅ Click funzionante'); }


  today: Date = new Date();
  selectedDate: Date = new Date();
  showDatePicker = false;

  bookings: any[] = [];
  filteredBookings: any[] = [];

  newBooking = {
    people: 1,
    date: new Date().toISOString(),
    time: '19:00',
  };

  constructor(private bookingService: BookingService) {}

timeOptions: string[] = [];

  ngOnInit() {
    this.generateTimeOptions();
    this.loadBookings();
  }

  generateTimeOptions() {
    const startHour = 19; // 19:00
    const endHour = 24;   // 00:00
    const interval = 15;  // minuti
    const times: string[] = [];

    for (let h = startHour; h < endHour; h++) {
      for (let m = 0; m < 60; m += interval) {
        const hh = h.toString().padStart(2, '0');
        const mm = m.toString().padStart(2, '0');
        times.push(`${hh}:${mm}`);
      }
    }

    // Aggiungere anche mezzanotte "00:00"
    times.push('00:00');

    this.timeOptions = times;
    // Imposta default su 19:00
    this.newBooking.time = '19:00';
    console.log('🕒 [generateTimeOptions] Opzioni orario:', this.timeOptions);
  }

  async loadBookings() {
    console.log('📥 [loadBookings] Caricamento prenotazioni...');
    this.bookingService.getBookings().subscribe({
      next: (data) => {
        this.bookings = data;
        this.filterBookingsByDate();
      },
      error: (err) => console.error(err),
    });
    console.log('✅ Prenotazioni ricevute:', this.bookings);
    this.filterBookingsByDate();
  }

  filterBookingsByDate() {
    console.log('📆 [filterBookingsByDate] Filtrando per:', this.selectedDate);

    this.filteredBookings = this.bookings.filter((b) => {
      const bookingDate = new Date(b.date);
      if (isNaN(bookingDate.getTime())) {
        console.warn('⚠️ Data non valida:', b.date);
        return false;
      }
      return (
        bookingDate.getFullYear() === this.selectedDate.getFullYear() &&
        bookingDate.getMonth() === this.selectedDate.getMonth() &&
        bookingDate.getDate() === this.selectedDate.getDate()
      );
    });

    console.log('📊 Prenotazioni filtrate:', this.filteredBookings);
  }

  changeDate(date: Date) {
    console.log('📅 [changeDate] Data selezionata:', date);
    this.selectedDate = date;
    this.filterBookingsByDate();
  }

  toggleDatePicker(force?: boolean) {
    this.showDatePicker = force ?? !this.showDatePicker;
    console.log(
      `📅 [toggleDatePicker] Stato datepicker: ${this.showDatePicker}`
    );
  }

  getPreviousDays(n: number): Date[] {
    return Array.from({ length: n }, (_, i) => {
      const d = new Date(this.today);
      d.setDate(d.getDate() - (n - i));
      return d;
    });
  }

  getNextDays(n: number): Date[] {
    return Array.from({ length: n }, (_, i) => {
      const d = new Date(this.today);
      d.setDate(d.getDate() + (i + 1));
      return d;
    });
  }

  isSameDate(d1: Date, d2: Date): boolean {
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  }

  addBooking() {
    console.log('🆕 [addBooking] Nuova prenotazione:', this.newBooking);
    // qui chiamata al backend per salvare
  }
}
