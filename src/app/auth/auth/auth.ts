import { Component } from '@angular/core';
import { Login } from '../login/login';
import { Registration } from '../registration/registration';

@Component({
  selector: 'app-auth',
  imports: [
    Login,
    Registration,
    
  ],
  templateUrl: './auth.html',
  styleUrl: './auth.scss'
})
export class Auth {

  currentView: 'login' | 'registration' = 'login';

  showLogin() { 
    this.currentView = 'login'; 
  }

  showRegistration() { 
    this.currentView = 'registration'; 
  }

}
