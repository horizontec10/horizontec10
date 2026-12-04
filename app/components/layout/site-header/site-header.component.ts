import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ThemeToggleComponent } from '@/features/theme/theme-toggle/theme-toggle.component';
import { BrandLogoComponent } from '@/components/ui/brand-logo/brand-logo.component';

@Component({
  selector: 'hzt-site-header',
  standalone: true,
  imports: [BrandLogoComponent, ThemeToggleComponent],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeaderComponent {
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
