import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})



export class Login {

  constructor(private router: Router){}

  @Output() registerClick = new EventEmitter<void>();

  signIn() {
    console.warn('run');
    // ... dein Login
    this.router.navigate(['dashboard']);
  }

  toogleRegistration() {
    this.registerClick.emit(); // Parent schaltet auf registration
  }


}
