import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Testimonial {
  name: string;
  image: string;
  quote: string;
  layout: string;
}

@Component({
  selector: 'app-clients',
  imports: [NgOptimizedImage],
  templateUrl: './clients.html',
  styleUrl: './clients.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Clients {
  protected readonly testimonials: Testimonial[] = [
    {
      name: 'Mariana Oliveira',
      image: 'assets/usuarios/user-1.png',
      quote: 'Tudo fresquinho e muito gostoso. Virei cliente!',
      layout: 'wide',
    },
    {
      name: 'Camila Souza',
      image: 'assets/usuarios/user-2.png',
      quote: 'Os salgados são deliciosos e o atendimento é ótimo.',
      layout: 'tall',
    },
    {
      name: 'Roberto Lima',
      image: 'assets/usuarios/user-3.png',
      quote: 'Pães quentinhos e sabor de casa. Recomendo!',
      layout: 'compact',
    },
    {
      name: 'Pedro Santos',
      image: 'assets/usuarios/user-4.png',
      quote: 'Sempre encontro produtos frescos e feitos com carinho.',
      layout: 'portrait',
    },
    {
      name: 'Lucas Ferreira',
      image: 'assets/usuarios/user-5.png',
      quote: 'Qualidade e sabor em cada pedaço.',
      layout: 'compact',
    },
    {
      name: 'Ana Costa',
      image: 'assets/usuarios/user-6.png',
      quote: 'Atendimento excelente e tudo muito saboroso!',
      layout: 'wide',
    },
    {
      name: 'Fernanda Alves',
      image: 'assets/usuarios/user-7.png',
      quote: 'Minha padaria favorita para o café da manhã.',
      layout: 'portrait',
    },
  ];
}
