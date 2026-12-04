import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HomePageComponent } from './pages/home/home-page.component';

@Component({
  selector: 'hzt-root',
  standalone: true,
  imports: [HomePageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
