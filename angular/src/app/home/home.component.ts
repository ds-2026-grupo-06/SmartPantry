import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BarraSuperior } from '../Componentes/barra-superior/barra-superior';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [BarraSuperior, RouterLink]
})
export class HomeComponent {
  
}
