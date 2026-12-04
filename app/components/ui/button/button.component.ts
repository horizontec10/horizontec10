import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'hzt-button',
  standalone: true,
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  @Input({ required: true }) href!: string;
  @Input() variant: 'primary' | 'accent' | 'surface' = 'primary';
  @Input() external = false;
}
