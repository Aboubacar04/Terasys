import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  form = { prenom: '', nom: '', email: '', sujet: '', budget: '', message: '' };
  sent = false;

  budgets = ['Moins de 500 000 FCFA', '500 000 – 1 500 000 FCFA', '1 500 000 – 5 000 000 FCFA', 'Plus de 5 000 000 FCFA', 'À discuter'];

 

send() {
  emailjs.send(
    'service_4ncsvgn',
    'template_0t9u1yb',
    {
      prenom: this.form.prenom,
      nom: this.form.nom,
      email: this.form.email,
      tel: this.form.sujet,
      budget: this.form.budget,
      message: this.form.message
    },
    'qv7S0u0njCX1NtwU1'
  ).then(() => {
    this.sent = true;
    setTimeout(() => this.sent = false, 4000);
  }, (error) => {
    console.error('Erreur:', error);
  });
}
}
