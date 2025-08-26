import { Component } from '@angular/core';
import { Header } from "../../components/header/header";
import { Footer } from "../../components/footer/footer";

@Component({
  selector: 'app-kunden',
  imports: [Header, Footer],
  templateUrl: './kunden.html',
  styleUrl: './kunden.scss'
})
export class Kunden {

}
