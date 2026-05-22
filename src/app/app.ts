import { Component } from '@angular/core';
import { HeaderComponent } from './lab8/header/header';
import { HomeComponent } from './lab8/home/home';
import { FooterComponent } from './lab8/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, HomeComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
