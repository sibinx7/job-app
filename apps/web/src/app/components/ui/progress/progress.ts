import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  numberAttribute,
} from '@angular/core';
import { BsTheme, cx, BS_HOST_BLOCK, themeClass } from '../core/bootstrap';

/** `<bs-progress [value]="40" showValue striped animated theme="success" />` */
@Component({
  selector: 'bs-progress',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="progress-bar" [class]="barClasses()" [style.width.%]="percent()">
      @if (showValue()) {
        {{ percent() }}%
      } @else {
        {{ label() }}
      }
    </div>
  `,
  styles: BS_HOST_BLOCK,
  host: {
    class: 'progress',
    role: 'progressbar',
    '[attr.aria-valuenow]': 'value()',
    '[attr.aria-valuemin]': '0',
    '[attr.aria-valuemax]': 'max()',
    '[attr.aria-label]': 'ariaLabel() || null',
    '[style.height]': 'height() || null',
  },
})
export class BsProgress {
  readonly value = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  /** Text inside the bar (ignored when `showValue`). */
  readonly label = input('');
  readonly showValue = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input('');
  readonly theme = input<BsTheme>();
  readonly striped = input(false, { transform: booleanAttribute });
  readonly animated = input(false, { transform: booleanAttribute });
  /** CSS height, e.g. `"4px"`. */
  readonly height = input('');

  protected readonly percent = computed(() =>
    Math.round(Math.min(100, Math.max(0, (this.value() / (this.max() || 1)) * 100))),
  );
  protected readonly barClasses = computed(() =>
    cx(
      themeClass(this.theme()),
      (this.striped() || this.animated()) && 'progress-bar-striped',
      this.animated() && 'progress-bar-animated',
    ),
  );
}
