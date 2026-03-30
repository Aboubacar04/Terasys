import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  cat: string;
  title: string;
  desc: string;
  img: string;
  tags: string[];
  size: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss'
})
export class PortfolioComponent {
  projects: Project[] = [
    {
      cat: 'PLATEFORME DIGITALE',
      title: 'Dashboard Analytics Temps Réel',
      desc: 'Visualisation de données complexes pour une entreprise de logistique internationale.',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=90',
      tags: ['Application Web', 'Données temps réel', 'Dashboard'],
      size: 'large'
    },
    {
      cat: 'E-COMMERCE',
      title: 'Boutique en ligne Premium',
      desc: 'Expérience d\'achat haut de gamme pour une marque de mode africaine.',
      img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&q=90',
      tags: ['E-commerce', 'Paiement en ligne'],
      size: 'small'
    },
    {
      cat: 'GESTION INTERNE',
      title: 'Système RH & Paie',
      desc: 'Solution complète de gestion des ressources humaines pour 200+ employés.',
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&q=90',
      tags: ['Système de gestion', 'RH'],
      size: 'small'
    },
    {
      cat: 'SITE VITRINE',
      title: 'Présence digitale Cabinet Médical',
      desc: 'Site vitrine moderne avec prise de rendez-vous en ligne pour un cabinet médical.',
      img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=90',
      tags: ['Site vitrine', 'Réservation en ligne'],
      size: 'large'
    }
  ];
}
