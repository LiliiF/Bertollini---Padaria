import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Clients } from '../../components/clients/clients';
import { Footer } from '../../components/footer/footer';
import { Hero } from '../../components/hero/hero';
import { Products } from '../../components/products/products';

@Component({
  selector: 'app-home',
  imports: [Hero, Products, Clients, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
