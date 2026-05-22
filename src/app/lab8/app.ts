import { Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { HomeComponent } from './home/home';
import { FooterComponent } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, HomeComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <app-home></app-home>
    <app-footer></app-footer>
  `
})
export class App {}
