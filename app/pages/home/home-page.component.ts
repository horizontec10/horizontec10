import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CompanySectionComponent } from '../../components/sections/company/company-section.component';
import { HeroSectionComponent } from '../../components/sections/hero/hero-section.component';
import { SolarisSectionComponent } from '../../components/sections/solaris/solaris-section.component';
import { SiteFooterComponent } from '../../components/layout/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../../components/layout/site-header/site-header.component';

@Component({
  selector: 'hzt-home-page',
  standalone: true,
  imports: [SiteHeaderComponent, HeroSectionComponent, CompanySectionComponent, SolarisSectionComponent, SiteFooterComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {}
