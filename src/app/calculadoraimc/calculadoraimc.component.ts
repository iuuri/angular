import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadoraimc',
  imports: [FormsModule, CommonModule],
  templateUrl: './calculadoraimc.component.html',
  styleUrl: './calculadoraimc.component.scss',
})
export class CalculadoraimcComponent {
  peso: number = 0;
  altura: number = 0;
  resultado: number = 0;

  calcularimc() {
    this.resultado = parseFloat(
      (this.peso / (this.altura * this.altura)).toFixed(2)
    );
  }
}
