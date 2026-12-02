import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BsTheme, cx } from '../core/bootstrap';

/** `<bs-spinner />`, `<bs-spinner type="grow" small theme="success" label="Saving…" />` */
@Component({
  selector: 'bs-spinner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<span class="visually-hidden">{{ label() }}</span>',
  host: {
    role: 'status',
    '[class]': 'classes()',
    '[style.--bs-spinner-width]': 'size()',
    '[style.--bs-spinner-height]': 'size()',
  },
})
export class BsSpinner {
  /** Bootstrap 6 spinners are `1em` (text size) by default; pass e.g. `"2rem"` for a bigger one. */
  readonly size = input<string | null>(null);
  readonly type = input<'border' | 'grow'>('border');
  readonly small = input(false, { transform: booleanAttribute });
  readonly theme = input<BsTheme>();
  readonly label = input('Loading…');

  protected readonly classes = computed(() =>
    cx(`spinner-${this.type()}`, this.small() && 'spinner-sm', this.theme() && `fg-${this.theme()}`),
  );
}
