import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stack',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stack.html',
  styleUrl: './stack.scss'
})
export class StackComponent {
  process = [
    { num: '01', title: 'Découverte', desc: 'On analyse votre projet, vos objectifs et vos utilisateurs pour définir la meilleure approche.' },
    { num: '02', title: 'Conception', desc: 'Maquettes, prototypes interactifs et architecture — tout est validé avec vous avant de coder.' },
    { num: '03', title: 'Développement', desc: 'Code propre, testé et documenté. Des sprints réguliers pour vous montrer l\'avancement en temps réel.' },
    { num: '04', title: 'Lancement', desc: 'Mise en production soignée, tests finaux, formation et accompagnement au lancement.' },
    { num: '05', title: 'Évolution', desc: 'Votre projet grandit avec vous. Maintenance, mises à jour et nouvelles fonctionnalités à la demande.' }
  ];

  testimonials = [
    {
      text: 'TeraSys a transformé notre vision en une plateforme exceptionnelle. Délais respectés, qualité irréprochable et équipe vraiment à l\'écoute.',
      name: 'Amadou Diallo',
      role: 'CEO, TechDakar',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=90'
    },
    {
      text: 'Notre site e-commerce a multiplié nos ventes par 3 en 6 mois. Un investissement qui vaut chaque centime. Je recommande vivement.',
      name: 'Fatou Ndiaye',
      role: 'Fondatrice, ModaAfrika',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=90'
    },
    {
      text: 'Professionnels, créatifs et très réactifs. Notre système de gestion RH a révolutionné nos processus internes. Excellent travail.',
      name: 'Pierre Dupont',
      role: 'DRH, Groupe Sahel',
      img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=90'
    }
  ];
}
