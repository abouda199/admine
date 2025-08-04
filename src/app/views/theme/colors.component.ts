// colors.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-colors',
  templateUrl: './colors.component.html',
})
export class ColorsComponent {
  // Liste d'événements
  evenements = [
    {
      titre: 'Bootcamp CODE TO RISE',
      description: 'Retour en photos sur notre bootcamp CODE TO RISE – “When Web Meets AI” Une immersion captivante au cœur des...',
      image: 'assets/images/bootcamp.jpg'
    },
    {
      titre: 'Remise des diplômes – 15e édition',
      description: '🎓 Cérémonie de Remise des Diplômes – Promo 2025 C’est avec fierté et émotion que l’École Polytechnique de Sousse a...',
      image: 'assets/images/remise.jpg'
    },
    {
      titre: 'TCPC 2K25',
      description: 'TCPC 2025 Le Tunisian Collegiate Programming Contest revient pour une édition 2025 encore plus palpitante ! Pendant deux journées intenses,...',
      image: 'assets/images/vue.jpg'
    }
  ];
}
