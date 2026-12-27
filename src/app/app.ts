import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { LucideDumbbell } from '@lucide/angular';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, LucideDumbbell],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('fitnessApp');
}
