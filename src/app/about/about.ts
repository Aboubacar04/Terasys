import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {
  values = [
    { icon: '◆', title: 'Excellence', desc: 'Chaque ligne de code, chaque pixel est pensé pour la perfection et la durabilité.' },
    { icon: '◈', title: 'Transparence', desc: 'Vous êtes impliqué à chaque étape. Pas de surprise, juste des résultats.' },
    { icon: '◉', title: 'Innovation', desc: 'Nous utilisons les technologies les plus modernes pour vous donner une longueur d\'avance.' },
    { icon: '◐', title: 'Réactivité', desc: 'Une équipe disponible, des délais respectés, un support toujours présent.' }
  ];
}
