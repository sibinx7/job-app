import { booleanAttribute, Directive, effect, input } from '@angular/core';
import { BsPlacement, injectBsInstance } from '../core/bootstrap';

/**
 * ```html
 * <button bsButton bsTooltip="Copy to clipboard" bsTooltipPlacement="bottom">Copy</button>
 * ```
 */
@Directive({
  selector: '[bsTooltip]',
  exportAs: 'bsTooltip',
})
export class BsTooltip {
  readonly text = input.required<string>({ alias: 'bsTooltip' });
  readonly placement = input<BsPlacement>('top', { alias: 'bsTooltipPlacement' });
  /** `hover focus` (default), `click`, `focus`, `manual`. */
  readonly trigger = input('hover focus', { alias: 'bsTooltipTrigger' });
  readonly html = input(false, { alias: 'bsTooltipHtml', transform: booleanAttribute });
  readonly customClass = input('', { alias: 'bsTooltipClass' });
  readonly disabled = input(false, { alias: 'bsTooltipDisabled', transform: booleanAttribute });

  private readonly instance = injectBsInstance((bs, host) =>
    bs.Tooltip.getOrCreateInstance(host, {
      title: this.text(),
      placement: this.placement(),
      trigger: this.trigger(),
      html: this.html(),
      customClass: this.customClass(),
    }),
  );

  constructor() {
    effect(() => {
      const text = this.text();
      this.instance()?.setContent({ '.tooltip-inner': text });
    });
    effect(() => {
      const instance = this.instance();
      if (!instance) return;
      if (this.disabled()) instance.disable();
      else instance.enable();
    });
  }

  show(): void {
    void this.instance()?.show();
  }
  hide(): void {
    void this.instance()?.hide();
  }
}
