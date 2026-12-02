import { Directive, input } from '@angular/core';

/**
 * Toggles a class (or attribute) on the element when clicked (Bootstrap `Toggler`).
 * ```html
 * <div bsToggler="bg-subtle-info">Click to highlight</div>
 * <div bsToggler="true" bsTogglerAttribute="hidden">…</div>
 * ```
 * In Angular you will usually prefer `[class.x]` bindings; this exists for parity with Bootstrap.
 */
@Directive({
  selector: '[bsToggler]',
  host: {
    'data-bs-toggle': 'toggler',
    '[attr.data-bs-value]': 'value()',
    '[attr.data-bs-attribute]': 'attribute()',
  },
})
export class BsToggler {
  readonly value = input.required<string>({ alias: 'bsToggler' });
  readonly attribute = input('class', { alias: 'bsTogglerAttribute' });
}
