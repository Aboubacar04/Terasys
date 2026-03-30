import { Injectable } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Injectable({ providedIn: 'root' })
export class AnimationService {

  initScrollAnimations() {
    gsap.utils.toArray('.anim-fadeup').forEach((el: any) => {
      gsap.fromTo(el, { opacity: 0, y: 55 }, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      });
    });

    gsap.utils.toArray('.anim-fadeleft').forEach((el: any) => {
      gsap.fromTo(el, { opacity: 0, x: -70 }, {
        opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    gsap.utils.toArray('.anim-faderight').forEach((el: any) => {
      gsap.fromTo(el, { opacity: 0, x: 70 }, {
        opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    gsap.utils.toArray('.anim-scalein').forEach((el: any) => {
      gsap.fromTo(el, { opacity: 0, scale: 0.8 }, {
        opacity: 1, scale: 1, duration: 0.85, ease: 'back.out(1.6)',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      });
    });

    gsap.utils.toArray('.anim-stagger').forEach((parent: any) => {
      gsap.fromTo(Array.from(parent.children), { opacity: 0, y: 45 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.13,
        scrollTrigger: { trigger: parent, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    gsap.utils.toArray('.anim-reveal').forEach((el: any) => {
      gsap.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, {
        clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    gsap.utils.toArray('.anim-parallax').forEach((el: any) => {
      gsap.to(el, {
        yPercent: -14, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });

    gsap.utils.toArray('.anim-counter').forEach((el: any) => {
      const target = parseFloat(el.dataset['target'] || '0');
      const suffix = el.dataset['suffix'] || '';
      ScrollTrigger.create({
        trigger: el, start: 'top 88%', once: true,
        onEnter: () => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target, duration: 2.2, ease: 'power2.out',
            onUpdate: () => { el.textContent = Math.round(obj.val) + suffix; }
          });
        }
      });
    });
  }

  initCursor() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const cursor = document.querySelector('.cursor') as HTMLElement;
    const dot = document.querySelector('.cursor-dot') as HTMLElement;
    if (!cursor || !dot) return;

    document.addEventListener('mousemove', (e) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.55, ease: 'power2.out' });
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.08 });
    });

    document.querySelectorAll('button, a, .port-card, .value-card, .testi-card').forEach(el => {
      el.addEventListener('mouseenter', () => gsap.to(cursor, { scale: 2.2, duration: 0.3 }));
      el.addEventListener('mouseleave', () => gsap.to(cursor, { scale: 1, duration: 0.3 }));
    });

    document.addEventListener('mousedown', () => gsap.to(cursor, { scale: 0.75, duration: 0.1 }));
    document.addEventListener('mouseup',   () => gsap.to(cursor, { scale: 1, duration: 0.15 }));
  }

  initHeroEntrance() {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo('.slide.active .slide-tag',
      { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .fromTo('.slide.active .slide-title',
        { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.3')
      .fromTo('.slide.active .slide-desc',
        { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      .fromTo('.slide.active .slide-btns',
        { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      .fromTo('.float-a, .float-b, .float-c',
        { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.7, ease: 'back.out(1.4)', stagger: 0.15 }, '-=0.3')
      .fromTo('.slide-counter',
        { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.3');
  }
}
