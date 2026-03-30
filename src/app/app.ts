import { Component, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AnimationService } from './animations/animation.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit {
  constructor(private anim: AnimationService) {}

  ngAfterViewInit() {
    setTimeout(() => {
      window.scrollTo(0, 0);
      this.anim.initScrollAnimations();
      this.anim.initCursor();
      this.anim.initHeroEntrance();
      this.animateNavbarText();
    }, 3900);
  }

  animateNavbarText() {
    const el = document.querySelector('.logo-name');
    if (!el) return;
    const chars = [
      {c:'T',o:false},{c:'e',o:false},{c:'r',o:false},{c:'a',o:false},
      {c:'S',o:true}, {c:'y',o:true}, {c:'s',o:true}
    ];
    el.innerHTML = chars.map((ch,i) =>
      `<span class="char${ch.o?' orange':''}" style="animation-delay:${0.08*i}s">${ch.c}</span>`
    ).join('');
  }
}
