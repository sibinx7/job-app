import { booleanAttribute, computed, Directive, ElementRef, inject, input } from '@angular/core';
import { booleanOrBreakpoint, BsTheme, cx, responsiveClass, themeClass } from '../core/bootstrap';

/**
 * Attribute directives so `.list-group > .list-group-item` selectors keep working.
 * ```html
 * <ul bsListGroup flush>
 *   <li bsListGroupItem active>Active</li>
 *   <a bsListGroupItem routerLink="/jobs">Link (auto "action")</a>
 * </ul>
 * ```
 */
@Directive({
  selector: 'ul[bsListGroup], ol[bsListGroup], div[bsListGroup]',
  host: { '[class]': 'classes()' },
})
export class BsListGroup {
  readonly flush = input(false, { transform: booleanAttribute });
  readonly numbered = input(false, { transform: booleanAttribute });
  /** `true` or a breakpoint (`md` → horizontal from md up). */
  readonly horizontal = input(false, { transform: booleanOrBreakpoint });

  protected readonly classes = computed(() =>
    cx(
      'list-group',
      this.flush() && 'list-group-flush',
      this.numbered() && 'list-group-numbered',
      responsiveClass(this.horizontal(), 'list-group-horizontal'),
    ),
  );
}

@Directive({
  selector:
    'li[bsListGroupItem], a[bsListGroupItem], button[bsListGroupItem], label[bsListGroupItem], div[bsListGroupItem]',
  host: {
    '[class]': 'classes()',
    '[attr.aria-current]': 'active() ? "true" : null',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
  },
})
export class BsListGroupItem {
  private readonly tag = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName;

  readonly active = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly theme = input<BsTheme>();
  /** Hover/active styling; defaults to true for `<a>` and `<button>`. */
  readonly action = input<boolean | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v === undefined ? undefined : booleanAttribute(v)),
  });

  protected readonly classes = computed(() =>
    cx(
      'list-group-item',
      (this.action() ?? (this.tag === 'A' || this.tag === 'BUTTON')) && 'list-group-item-action',
      this.active() && 'active',
      this.disabled() && 'disabled',
      themeClass(this.theme()),
    ),
  );
}
