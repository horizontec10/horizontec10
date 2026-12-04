import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SiteFooterComponent } from '@/components/layout/site-footer/site-footer.component';
import { SiteHeaderComponent } from '@/components/layout/site-header/site-header.component';

import { ButtonComponent } from '@/components/ui/button/button.component';
import { SectionTitleComponent } from '@/components/ui/section-title/section-title.component';

@Component({
  selector: 'hzt-home-page',
  standalone: true,
  imports: [SiteHeaderComponent, SiteFooterComponent, ButtonComponent, SectionTitleComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {}
