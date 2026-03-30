import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-marquee-band',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './marquee-band.html',
  styleUrl: './marquee-band.scss'
})
export class MarqueeBandComponent {
  items = [
    'Sites Web', 'Applications Mobiles', 'E-Commerce',
    'Systèmes de Pointage', 'Dashboards', 'ERP & CRM',
    'Gestion RH', 'Portails Clients', 'Maintenance 24/7',
    'Déploiement Cloud', 'Sécurité Web', 'Audit Digital'
  ];
}
