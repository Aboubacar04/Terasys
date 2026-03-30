import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar';
import { HeroComponent } from '../hero/hero';
import { MarqueeBandComponent } from '../marquee-band/marquee-band';
import { ServicesComponent } from '../services/services';
import { CtaBandComponent } from '../cta-band/cta-band';
import { AboutComponent } from '../about/about';
import { PortfolioComponent } from '../portfolio/portfolio';
import { StackComponent } from '../stack/stack';
import { ContactComponent } from '../contact/contact';
import { FooterComponent } from '../footer/footer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarComponent, HeroComponent, MarqueeBandComponent,
    ServicesComponent, CtaBandComponent, AboutComponent,
    PortfolioComponent, StackComponent, ContactComponent, FooterComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {}
