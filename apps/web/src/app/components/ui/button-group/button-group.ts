import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { cx } from '../core/bootstrap';
import { BsButtonSize } from '../button/button';

/** `<bs-button-group size="sm" vertical divider ariaLabel="Actions">…buttons…</bs-button-group>` */
@Component({
  selector: 'bs-button-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    role: 'group',
    '[class]': 'classes()',
    '[attr.aria-label]': 'ariaLabel() || null',
  },
})
export class BsButtonGroup {
  readonly size = input<BsButtonSize>('md');
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly divider = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input('');

  protected readonly classes = computed(() =>
    cx(
      this.vertical() ? 'btn-group-vertical' : 'btn-group',
      this.size() !== 'md' && `btn-group-${this.size()}`,
      this.divider() && 'btn-group-divider',
    ),
  );
}

/** Row of button groups. */
@Component({
  selector: 'bs-button-toolbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    class: 'btn-toolbar',
    role: 'toolbar',
    '[attr.aria-label]': 'ariaLabel() || null',
  },
})
export class BsButtonToolbar {
  readonly ariaLabel = input('');
}
