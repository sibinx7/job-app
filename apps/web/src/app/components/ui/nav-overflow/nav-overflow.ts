import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BS_HOST_BLOCK, BsBreakpoint, injectBsInstance } from '../core/bootstrap';

/**
 * Moves nav items that don't fit into a "More" menu (Bootstrap `NavOverflow`).
 * ```html
 * <bs-nav-overflow>
 *   <ul bsNav="pills">…</ul>
 * </bs-nav-overflow>
 * ```
 * Note: Bootstrap moves overflowing `<li>`s in the DOM; keep the items static
 * (don't add/remove them with `@if`/`@for` after render).
 */
@Component({
  selector: 'bs-nav-overflow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  styles: BS_HOST_BLOCK,
  host: { class: 'nav-overflow' },
})
export class BsNavOverflow {
  readonly moreText = input('More');
  /** Collapse everything into the menu below this breakpoint. */
  readonly collapseBelow = input<BsBreakpoint | 0>(0);

  private readonly instance = injectBsInstance((bs, host) =>
    bs.NavOverflow.getOrCreateInstance(host, {
      moreText: this.moreText(),
      collapseBelow: this.collapseBelow(),
    }),
  );

  /** Re-measure after the items changed. */
  update(): void {
    this.instance()?.update();
  }
}
