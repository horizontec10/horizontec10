import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'hzt-brand-logo',
  standalone: true,
  templateUrl: './brand-logo.component.html',
  styleUrl: './brand-logo.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandLogoComponent {}
