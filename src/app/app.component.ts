import { Component } from '@angular/core';
import { CalculadoraimcComponent } from './calculadoraimc/calculadoraimc.component';

@Component({
  selector: 'app-root',
  imports: [CalculadoraimcComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'conceitos-basicos';
}
