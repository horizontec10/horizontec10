import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '../../ui/button/button.component';
import { SectionTitleComponent } from '../../ui/section-title/section-title.component';

@Component({
  selector: 'hzt-solaris-section',
  standalone: true,
  imports: [ButtonComponent, SectionTitleComponent],
  templateUrl: './solaris-section.component.html',
  styleUrl: './solaris-section.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SolarisSectionComponent {}
