import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  num: string; icon: string; title: string;
  desc: string; items: string[]; img: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class ServicesComponent {
  services: Service[] = [
    {
      num: '01', icon: 'monitor',
      title: 'Sites & Applications Web',
      desc: 'Des interfaces modernes, rapides et intuitives qui captivent vos utilisateurs et reflètent parfaitement votre image de marque.',
      items: ['Sites vitrines premium', 'Plateformes e-commerce', 'Dashboards & espaces clients', 'Applications métier sur mesure'],
      img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=95'
    },
    {
      num: '02', icon: 'scan',
      title: 'Systèmes de Pointage & Scanner',
      desc: 'Des solutions modernes de gestion des présences avec scan QR code, badge ou empreinte. Suivi en temps réel depuis n\'importe quel appareil.',
      items: ['Pointage par QR Code ou badge', 'Scan via smartphone ou tablette', 'Tableau de bord temps réel', 'Rapports & exports automatiques'],
      img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=95'
    },
    {
      num: '03', icon: 'layers',
      title: 'Plateformes & Systèmes de Gestion',
      desc: 'Des solutions robustes et évolutives pour gérer vos données, automatiser vos processus et connecter vos équipes.',
      items: ['Systèmes ERP & CRM sur mesure', 'Gestion RH & paie', 'Portails clients & collaborateurs', 'Intégrations & synchronisations'],
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=95'
    },
    {
      num: '04', icon: 'shield',
      title: 'Mise en ligne & Maintenance',
      desc: 'Votre solution hébergée, sécurisée et maintenue en permanence. Nous garantissons sa disponibilité et son évolution.',
      items: ['Hébergement & mise en production', 'Sécurisation & sauvegardes', 'Mises à jour & nouvelles fonctionnalités', 'Support réactif 24/7'],
      img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=95'
    }
  ];

  stats = [
    { val: '20', suffix: '+', label: 'PROJETS LIVRÉS' },
    { val: '5', suffix: '+', label: 'ANNÉES D\'EXPÉRIENCE' },
    { val: '100', suffix: '%', label: 'SATISFACTION' },
    { val: '24', suffix: '/7', label: 'SUPPORT' }
  ];
}
