import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BsTheme, cx, themeClass } from '../core/bootstrap';

export type BsBadgeVariant = 'solid' | 'subtle' | 'outline';

/** `<bs-badge theme="success" variant="subtle" pill>New</bs-badge>` */
@Component({
  selector: 'bs-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    class: 'badge',
    '[class]': 'classes()',
  },
})
export class BsBadge {
  readonly theme = input<BsTheme | undefined>('primary');
  readonly variant = input<BsBadgeVariant>('solid');
  readonly pill = input(false, { transform: booleanAttribute });
  readonly large = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() =>
    cx(
      themeClass(this.theme()),
      this.variant() !== 'solid' && `badge-${this.variant()}`,
      this.pill() && 'rounded-pill',
      this.large() && 'badge-lg',
    ),
  );
}
