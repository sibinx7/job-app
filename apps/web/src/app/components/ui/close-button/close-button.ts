import { Directive, input } from '@angular/core';

/** `<button bsCloseButton (click)="…"></button>` */
@Directive({
  selector: 'button[bsCloseButton]',
  host: {
    class: 'btn-close',
    type: 'button',
    '[attr.aria-label]': 'ariaLabel()',
  },
})
export class BsCloseButton {
  readonly ariaLabel = input('Close');
}
