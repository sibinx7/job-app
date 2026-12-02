import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  input,
} from '@angular/core';
import { BsPlacement, BsTheme, cx, themeClass } from '../core/bootstrap';

/**
 * Dropdown menu (Bootstrap `Menu`). The toggle and the `bs-menu` must be siblings;
 * Bootstrap's data-API handles opening, closing, keyboard and positioning.
 * ```html
 * <button bsButton bsMenuToggle bsMenuPlacement="bottom-end">Account</button>
 * <bs-menu>
 *   <h6 bsMenuHeader>Signed in</h6>
 *   <a bsMenuItem routerLink="/profile">Profile</a>
 *   <hr bsMenuDivider />
 *   <button bsMenuItem theme="danger" (click)="logout()">Log out</button>
 * </bs-menu>
 * ```
 */
@Component({
  selector: 'bs-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    class: 'menu',
    '[class.menu-translucent]': 'translucent()',
    '[class.menu-scrollable]': 'scrollable()',
  },
})
export class BsMenu {
  readonly translucent = input(false, { transform: booleanAttribute });
  readonly scrollable = input(false, { transform: booleanAttribute });
}

@Directive({
  selector: '[bsMenuToggle]',
  host: {
    'data-bs-toggle': 'menu',
    'aria-expanded': 'false',
    '[attr.data-bs-placement]': 'placement()',
    '[attr.data-bs-auto-close]': 'autoClose()',
    '[attr.data-bs-offset]': 'offset()',
  },
})
export class BsMenuToggle {
  /** e.g. `bottom-end`, `end-start`, or responsive `"bottom-start md:bottom-end"`. */
  readonly placement = input<BsPlacement>('bottom-start', { alias: 'bsMenuPlacement' });
  /** `true` (any click), `inside`, `outside` or `false` (manual). */
  readonly autoClose = input<'true' | 'false' | 'inside' | 'outside'>('true', { alias: 'bsMenuAutoClose' });
  /** `"x,y"` offset in px. */
  readonly offset = input<string | null>(null, { alias: 'bsMenuOffset' });
}

@Directive({
  selector: 'a[bsMenuItem], button[bsMenuItem]',
  host: {
    '[class]': 'classes()',
    '[attr.aria-current]': 'active() ? "true" : null',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
  },
})
export class BsMenuItem {
  readonly active = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly theme = input<BsTheme>();

  protected readonly classes = computed(() =>
    cx('menu-item', this.active() && 'active', this.disabled() && 'disabled', themeClass(this.theme())),
  );
}

@Directive({ selector: 'hr[bsMenuDivider]', host: { class: 'menu-divider' } })
export class BsMenuDivider {}

@Directive({ selector: '[bsMenuHeader]', host: { class: 'menu-header' } })
export class BsMenuHeader {}
