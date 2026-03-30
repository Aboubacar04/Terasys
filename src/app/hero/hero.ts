import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Slide {
  tag: string; title: string; titleOrange: string;
  titleItalic: string; desc: string; btnMain: string; btnGhost: string; bg: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent implements OnInit, OnDestroy {
  current = 0; progress = 0;
  private progressTimer: any;
  readonly DURATION = 6000;

  slides: Slide[] = [
    {
      tag: 'CRÉATION DIGITALE',
      title: 'NOUS CRÉONS',
      titleOrange: 'DES EXPÉRIENCES',
      titleItalic: 'MÉMORABLES.',
      desc: 'Votre vision, notre expertise. TeraSys donne vie à vos idées les plus ambitieuses avec des solutions digitales sur mesure, modernes et performantes.',
      btnMain: 'Démarrer un projet',
      btnGhost: 'Découvrir nos services',
      bg: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=95'
    },
    {
      tag: 'SOLUTIONS SUR MESURE',
      title: 'VOTRE PROJET,',
      titleOrange: 'NOTRE MISSION,',
      titleItalic: 'VOTRE SUCCÈS.',
      desc: 'De la conception à la mise en ligne, TeraSys accompagne votre entreprise à chaque étape pour créer des solutions qui font la différence.',
      btnMain: 'Démarrer un projet',
      btnGhost: 'Notre approche',
      bg: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=95'
    },
    {
      tag: 'DÉPLOIEMENT & SUIVI',
      title: 'LIVRÉ',
      titleOrange: 'À TEMPS,',
      titleItalic: 'GARANTI.',
      desc: 'Chaque projet est suivi, maintenu et optimisé en continu par TeraSys pour que vous puissiez vous concentrer sur votre cœur de métier.',
      btnMain: 'Démarrer un projet',
      btnGhost: 'Voir le portfolio',
      bg: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1920&q=95'
    }
  ];

  constructor(private cdr: ChangeDetectorRef) {}
  ngOnInit() { this.startAutoPlay(); }
  ngOnDestroy() { this.stopAutoPlay(); }

  startAutoPlay() {
    this.progress = 0;
    const step = 100 / (this.DURATION / 50);
    this.progressTimer = setInterval(() => {
      this.progress += step;
      if (this.progress >= 100) { this.next(); return; }
      this.cdr.detectChanges();
    }, 50);
  }

  stopAutoPlay() { clearInterval(this.progressTimer); }
  goTo(i: number) { this.stopAutoPlay(); this.current = i; this.startAutoPlay(); }
  next() { this.stopAutoPlay(); this.current = (this.current + 1) % this.slides.length; this.startAutoPlay(); }
  prev() { this.stopAutoPlay(); this.current = (this.current - 1 + this.slides.length) % this.slides.length; this.startAutoPlay(); }
  get currentLabel() { return String(this.current + 1).padStart(2, '0'); }
  get totalLabel() { return String(this.slides.length).padStart(2, '0'); }

  scrollToContact() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }
}
