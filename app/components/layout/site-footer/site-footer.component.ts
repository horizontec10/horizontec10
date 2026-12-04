import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BrandLogoComponent } from '@/components/ui/brand-logo/brand-logo.component';

@Component({
  selector: 'hzt-site-footer',
  standalone: true,
  imports: [BrandLogoComponent],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooterComponent {
  readonly currentYear = new Date().getFullYear();
}
