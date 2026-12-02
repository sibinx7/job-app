import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { BsTheme, BS_HOST_BLOCK, themeClass } from '../core/bootstrap';

/**
 * ```html
 * <bs-alert theme="success" dismissible (dismissed)="onDismiss()">Saved!</bs-alert>
 * ```
 * Use `class="alert-link"` on links and `class="alert-heading"` on headings inside.
 */
@Component({
  selector: 'bs-alert',
  exportAs: 'bsAlert',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-content />
    @if (dismissible()) {
      <button type="button" class="btn-close ms-auto" aria-label="Close" (click)="close()"></button>
    }
  `,
  styles: BS_HOST_BLOCK,
  host: {
    class: 'alert',
    role: 'alert',
    '[class]': 'themeClass(theme())',
    '[class.hiding]': 'hiding()',
    '[style.display]': 'closed() ? "none" : null',
  },
})
export class BsAlert {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly theme = input<BsTheme>();
  readonly dismissible = input(false, { transform: booleanAttribute });
  readonly dismissed = output<void>();

  protected readonly hiding = signal(false);
  readonly closed = signal(false);
  protected readonly themeClass = themeClass;

  /** Fades the alert out, then hides it. */
  close(): void {
    if (this.closed() || this.hiding()) return;
    this.hiding.set(true);
    const duration = parseFloat(getComputedStyle(this.host).transitionDuration) * 1000 || 0;
    setTimeout(() => {
      this.hiding.set(false);
      this.closed.set(true);
      this.dismissed.emit();
    }, duration);
  }

  /** Shows a previously closed alert again. */
  reopen(): void {
    this.closed.set(false);
  }
}
