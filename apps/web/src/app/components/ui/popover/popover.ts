import { booleanAttribute, Directive, effect, input } from '@angular/core';
import { BsPlacement, injectBsInstance } from '../core/bootstrap';

/**
 * ```html
 * <button bsButton bsPopover="More details here" bsPopoverTitle="Info">Info</button>
 * ```
 */
@Directive({
  selector: '[bsPopover]',
  exportAs: 'bsPopover',
})
export class BsPopover {
  readonly content = input.required<string>({ alias: 'bsPopover' });
  readonly title = input('', { alias: 'bsPopoverTitle' });
  readonly placement = input<BsPlacement>('right', { alias: 'bsPopoverPlacement' });
  /** `click` (default), `hover`, `focus` (dismiss on next click), `manual`. */
  readonly trigger = input('click', { alias: 'bsPopoverTrigger' });
  readonly html = input(false, { alias: 'bsPopoverHtml', transform: booleanAttribute });
  readonly customClass = input('', { alias: 'bsPopoverClass' });

  private readonly instance = injectBsInstance((bs, host) =>
    bs.Popover.getOrCreateInstance(host, {
      title: this.title(),
      content: this.content(),
      placement: this.placement(),
      trigger: this.trigger(),
      html: this.html(),
      customClass: this.customClass(),
    }),
  );

  constructor() {
    effect(() => {
      const content = { '.popover-header': this.title(), '.popover-body': this.content() };
      this.instance()?.setContent(content);
    });
  }

  show(): void {
    void this.instance()?.show();
  }
  hide(): void {
    void this.instance()?.hide();
  }
  toggle(): void {
    void this.instance()?.toggle();
  }
}
