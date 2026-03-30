import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  scrolled = false;
  menuOpen = false;

  @HostListener('window:scroll')
  onScroll() { this.scrolled = window.scrollY > 50; }

  toggleMenu() { this.menuOpen = !this.menuOpen; }

  closeMenu() { this.menuOpen = false; }

 scrollToContact() {
  this.menuOpen = false;

  const phone = '221773909890'; // sans +
  const message = encodeURIComponent(
  'Bonjour, je viens depuis votre site et je voudrais vos services.'
);

  const url = `https://wa.me/${phone}?text=${message}`;

  window.open(url, '_blank');
}
}
