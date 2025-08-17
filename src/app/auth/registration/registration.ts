import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-registration',
  imports: [],
  templateUrl: './registration.html',
  styleUrl: './registration.scss'
})
export class Registration {

  @Output() backToLoginClick = new EventEmitter<void>();

  registration() {
    // ... Registrierung
  }

  returnToLogin() {
    this.backToLoginClick.emit(); // Parent schaltet auf login
  }
}
