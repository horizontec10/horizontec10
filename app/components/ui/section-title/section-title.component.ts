import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'hzt-section-title',
  standalone: true,
  templateUrl: './section-title.component.html',
  styleUrl: './section-title.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionTitleComponent {
  @Input({ required: true }) eyebrow!: string;
  @Input({ required: true }) title!: string;
  @Input() headingId = '';
  @Input() description = '';
  @Input() centered = false;
}
