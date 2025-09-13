import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { BookingsPage } from './bookings.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RouterModule.forChild([{ path: '', component: BookingsPage }]),
    BookingsPage  // <-- IMPORT invece di declarations

  ],
})
export class BookingsPageModule {}
