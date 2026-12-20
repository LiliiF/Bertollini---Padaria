import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Product {
  name: string;
  image: string;
  width: number;
  height: number;
}

@Component({
  selector: 'app-products',
  imports: [NgOptimizedImage],
  templateUrl: './products.html',
  styleUrl: './products.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Products {
  protected readonly products: Product[] = [
    { name: 'Pão de queijo', image: 'assets/produtos/prod-1.png', width: 220, height: 159 },
    { name: 'Salgados', image: 'assets/produtos/prod-2.png', width: 220, height: 163 },
    { name: 'Pães', image: 'assets/produtos/prod-3.png', width: 178, height: 203 },
  ];
}
