import { booleanAttribute, computed, Directive, input } from '@angular/core';
import { cx } from '../core/bootstrap';

export type BsNavVariant = 'tabs' | 'pills' | 'underline' | '';

/**
 * ```html
 * <ul bsNav="pills" fill>
 *   <li bsNavItem><a bsNavLink routerLink="/" routerLinkActive="active">Home</a></li>
 *   <li bsNavItem><a bsNavLink disabled>Disabled</a></li>
 * </ul>
 * ```
 * For switchable panes use `<bs-tabs>`.
 */
@Directive({
  selector: 'ul[bsNav], ol[bsNav], nav[bsNav], div[bsNav]',
  host: { '[class]': 'classes()' },
})
export class BsNav {
  readonly variant = input<BsNavVariant>('', { alias: 'bsNav' });
  /** Vertical pills. */
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly fill = input(false, { transform: booleanAttribute });
  readonly justified = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() =>
    cx(
      'nav',
      this.variant() && `nav-${this.variant()}`,
      this.vertical() && 'nav-pills-vertical',
      this.fill() && 'nav-fill',
      this.justified() && 'nav-justified',
    ),
  );
}

@Directive({ selector: '[bsNavItem]', host: { class: 'nav-item' } })
export class BsNavItem {}

@Directive({
  selector: 'a[bsNavLink], button[bsNavLink]',
  host: {
    class: 'nav-link',
    '[class.active]': 'active()',
    '[class.disabled]': 'disabled()',
    '[attr.aria-current]': 'active() ? "page" : null',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
  },
})
export class BsNavLink {
  readonly active = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
}
