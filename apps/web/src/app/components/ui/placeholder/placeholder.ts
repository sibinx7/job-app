import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BsTheme, cx } from '../core/bootstrap';

/**
 * Loading skeleton bar. Put `class="placeholder-wave"` (or `placeholder-pulse`) on a parent to animate.
 * `<p class="placeholder-wave"><bs-placeholder [width]="7" /> <bs-placeholder [width]="4" /></p>`
 */
@Component({
  selector: 'bs-placeholder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  host: {
    class: 'placeholder',
    'aria-hidden': 'true',
    '[class]': 'classes()',
    '[style.width]': 'cssWidth()',
  },
})
export class BsPlaceholder {
  /** 1–12 grid columns, or any CSS width string such as `"75%"`. */
  readonly width = input<number | string>(12);
  readonly size = input<'xs' | 'sm' | 'md' | 'lg'>('md');
  /** Background colour (`bg-*`). */
  readonly theme = input<BsTheme>();

  protected readonly cssWidth = computed(() => {
    const w = this.width();
    return typeof w === 'string' ? w : null;
  });
  protected readonly classes = computed(() => {
    const w = this.width();
    return cx(
      typeof w === 'number' && `col-${w}`,
      this.size() !== 'md' && `placeholder-${this.size()}`,
      this.theme() && `bg-${this.theme()}`,
    );
  });
}
