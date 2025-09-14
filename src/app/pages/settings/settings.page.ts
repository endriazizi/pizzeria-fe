import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
})
export class SettingsPage implements OnInit {

  constructor() { }

  ngOnInit() { }

  onClickTest() {
    console.log('✅ Click funzionante');
    alert('Bottone cliccato!');
  }

  onAnotherClick() {
    console.log('🔹 Altro bottone cliccato');
    alert('Altro bottone cliccato!');
  }
}
