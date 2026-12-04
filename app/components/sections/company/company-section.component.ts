import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionTitleComponent } from '../../ui/section-title/section-title.component';

@Component({
  selector: 'hzt-company-section',
  standalone: true,
  imports: [SectionTitleComponent],
  templateUrl: './company-section.component.html',
  styleUrl: './company-section.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanySectionComponent {}
