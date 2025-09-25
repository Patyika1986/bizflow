import { Component } from '@angular/core';
import { Header } from "../../components/header/header";
import { Footer } from "../../components/footer/footer";
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-kunden',
  imports: [Header, Footer],
  templateUrl: './kunden.html',
  styleUrl: './kunden.scss'
})
export class Kunden {

  constructor(private router:Router){}


  neuKundeAnlegen(){
    this.router.navigate(['kunden/neu-anlegen'])
  }
}
