import { booleanAttribute, computed, Directive, input } from '@angular/core';
import { BsTheme, cx, themeClass } from '../core/bootstrap';

export type BsButtonVariant = 'solid' | 'outline' | 'subtle' | 'text' | 'link' | 'icon';
export type BsButtonSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * ```html
 * <button bsButton theme="primary">Save</button>
 * <a bsButton variant="outline" theme="secondary" size="sm" routerLink="/jobs">Jobs</a>
 * <button bsButton variant="icon" aria-label="Settings">…svg…</button>
 * ```
 */
@Directive({
  selector: 'button[bsButton], a[bsButton], input[bsButton], label[bsButton]',
  exportAs: 'bsButton',
  host: {
    '[class]': 'classes()',
    '[attr.aria-pressed]': 'toggle() ? active() : null',
  },
})
export class BsButton {
  readonly variant = input<BsButtonVariant>('solid');
  readonly theme = input<BsTheme | undefined>('primary');
  readonly size = input<BsButtonSize>('md');
  /** Gradient + shadow on solid buttons. */
  readonly styled = input(false, { transform: booleanAttribute });
  readonly active = input(false, { transform: booleanAttribute });
  /** Exposes `aria-pressed` for toggle buttons. */
  readonly toggle = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() =>
    cx(
      'btn',
      `btn-${this.variant()}`,
      themeClass(this.theme()),
      this.size() !== 'md' && `btn-${this.size()}`,
      this.styled() && 'btn-styled',
      this.active() && 'active',
    ),
  );
}
