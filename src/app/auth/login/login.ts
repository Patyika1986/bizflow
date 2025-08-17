import { Component, EventEmitter, Input, Output } from '@angular/core';


@Component({
  selector: 'app-login',
  imports: [
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})



export class Login {

  @Output() registerClick = new EventEmitter<void>();

  signIn() {
    console.warn('run');
    // ... dein Login
  }

  toogleRegistration() {
    this.registerClick.emit(); // Parent schaltet auf registration
  }


}
