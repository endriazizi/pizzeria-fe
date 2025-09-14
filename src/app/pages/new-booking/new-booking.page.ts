import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
// import { BookingService, Booking } from '../../services/booking.service';
import { BookingNew, BookingNewService } from 'src/app/services/booking-new.service';

@Component({
  selector: 'app-new-booking',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './new-booking.page.html',
  styleUrls: ['./new-booking.page.scss'],
})
export class NewBookingPage {
  // Prenotazione con tutti i campi obbligatori
  newBooking: BookingNew = {
    table_id: null,
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    time: '19:00:00',
    people: 1,
  };

  timeOptions: string[] = [];

  constructor(private bookingNewService: BookingNewService) {
    this.generateTimeOptions();
  }

  generateTimeOptions() {
    const startHour = 19;
    const endHour = 24;
    const interval = 15;
    const times: string[] = [];

    for (let h = startHour; h < endHour; h++) {
      for (let m = 0; m < 60; m += interval) {
        times.push(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:00`);
      }
    }
    times.push('00:00:00'); // mezzanotte
    this.timeOptions = times;
    this.newBooking.time = '19:00:00';
  }

  addBooking() {
    console.log('🆕 [addBooking] Nuova prenotazione:', this.newBooking);

    this.bookingNewService.createBooking(this.newBooking).subscribe({
      next: (res) => {
        console.log('✅ Prenotazione salvata', res);
        alert('Prenotazione salvata con successo!');
      },
      error: (err) => {
        console.error('❌ Errore prenotazione', err);
        alert('Errore durante la creazione della prenotazione');
      },
    });
  }
}
