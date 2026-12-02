import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { BsTheme, cx, themeClass } from '../core/bootstrap';

/**
 * ```html
 * <bs-chip dismissible (dismissed)="remove(tag)">{{ tag }}</bs-chip>
 * <button bsChip theme="primary" [active]="selected" (click)="…">Filter</button>
 * ```
 * Don't combine `dismissible` with `button[bsChip]` (no nested buttons).
 */
@Component({
  selector: 'bs-chip, button[bsChip], a[bsChip]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (img()) {
      <img class="chip-img" [src]="img()" width="16" height="16" alt="" />
    }
    <ng-content />
    @if (dismissible()) {
      <button type="button" class="chip-dismiss" [attr.aria-label]="dismissLabel()" (click)="onDismiss($event)">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      </button>
    }
  `,
  host: {
    class: 'chip',
    '[class]': 'classes()',
  },
})
export class BsChip {
  readonly theme = input<BsTheme>();
  readonly active = input(false, { transform: booleanAttribute });
  readonly img = input<string | null>();
  readonly dismissible = input(false, { transform: booleanAttribute });
  readonly dismissLabel = input('Remove');
  readonly dismissed = output<void>();

  protected readonly classes = computed(() =>
    cx(themeClass(this.theme()), this.active() && 'active'),
  );

  protected onDismiss(event: Event): void {
    event.stopPropagation();
    this.dismissed.emit();
  }
}
