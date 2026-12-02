import { booleanAttribute, Directive, input } from '@angular/core';
import { injectBsInstance } from '../core/bootstrap';

/**
 * Highlights nav links as their sections scroll into view (Bootstrap `ScrollSpy`).
 * ```html
 * <nav id="toc"><ul bsNav="pills"><li bsNavItem><a bsNavLink href="#intro">Intro</a></li></ul></nav>
 * <div bsScrollspy="#toc" smoothScroll style="height: 300px; overflow-y: auto" tabindex="0">
 *   <h4 id="intro">Intro</h4> …
 * </div>
 * ```
 */
@Directive({
  selector: '[bsScrollspy]',
  exportAs: 'bsScrollspy',
})
export class BsScrollspy {
  /** Selector of the nav whose links point at the sections. */
  readonly target = input.required<string>({ alias: 'bsScrollspy' });
  readonly rootMargin = input<string | null>(null);
  readonly smoothScroll = input(false, { transform: booleanAttribute });

  private readonly instance = injectBsInstance((bs, host) =>
    bs.ScrollSpy.getOrCreateInstance(host, {
      target: this.target(),
      rootMargin: this.rootMargin(),
      smoothScroll: this.smoothScroll(),
    }),
  );

  /** Re-scan sections after content changed. */
  refresh(): void {
    this.instance()?.refresh();
  }
}
