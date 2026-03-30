import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cta-band',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cta-band.html',
  styleUrl: './cta-band.scss'
})
export class CtaBandComponent {
 scrollToContact() {
  const phone = '221773909890'; // sans +
  const message = encodeURIComponent(
    'Bonjour, je viens depuis votre site et je souhaite avoir plus d’informations sur vos services.'
  );

  const url = `https://wa.me/${phone}?text=${message}`;

  window.open(url, '_blank');
}
}
