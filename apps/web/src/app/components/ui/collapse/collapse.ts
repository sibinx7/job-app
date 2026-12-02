import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { bsUniqueId, BS_HOST_BLOCK, injectBsInstance, onBsEvents } from '../core/bootstrap';

/**
 * Animated show/hide region (Bootstrap `Collapse`).
 * ```html
 * <button bsButton [bsCollapseToggle]="details">Details</button>
 * <bs-collapse #details="bsCollapse" [(open)]="detailsOpen">…</bs-collapse>
 * ```
 */
@Component({
  selector: 'bs-collapse',
  exportAs: 'bsCollapse',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  styles: BS_HOST_BLOCK,
  host: {
    class: 'collapse',
    '[id]': 'id',
    '[class.collapse-horizontal]': 'horizontal()',
    '[class.collapse-instant]': 'instant()',
    // Only the initial state is bound; Bootstrap owns the `show` class afterwards.
    '[class.show]': 'initiallyOpen',
  },
})
export class BsCollapse {
  readonly open = model(false);
  readonly horizontal = input(false, { transform: booleanAttribute });
  /** Skip the animation. */
  readonly instant = input(false, { transform: booleanAttribute });
  readonly shown = output<void>();
  readonly hidden = output<void>();

  readonly id = bsUniqueId('bs-collapse');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private initial?: boolean;
  protected get initiallyOpen(): boolean {
    return (this.initial ??= this.open());
  }

  private readonly instance = injectBsInstance((bs, host) => {
    onBsEvents(host, {
      'shown.bs.collapse': () => {
        this.open.set(true);
        this.shown.emit();
      },
      'hidden.bs.collapse': () => {
        this.open.set(false);
        this.hidden.emit();
      },
    });
    return bs.Collapse.getOrCreateInstance(host);
  });

  constructor() {
    effect(() => {
      const instance = this.instance();
      const open = this.open();
      if (!instance) return;
      const isShown = this.host.classList.contains('show');
      if (open && !isShown) void instance.show();
      else if (!open && isShown) void instance.hide();
    });
  }

  show(): void {
    this.open.set(true);
  }
  hide(): void {
    this.open.set(false);
  }
  toggle(): void {
    this.open.update((v) => !v);
  }
}

/** Toggles a `bs-collapse` and keeps `aria-expanded`/`aria-controls` in sync. */
@Directive({
  selector: '[bsCollapseToggle]',
  host: {
    '(click)': 'onClick($event)',
    '[attr.aria-expanded]': 'target().open()',
    '[attr.aria-controls]': 'target().id',
  },
})
export class BsCollapseToggle {
  readonly target = input.required<BsCollapse>({ alias: 'bsCollapseToggle' });

  protected onClick(event: Event): void {
    event.preventDefault();
    this.target().toggle();
  }
}
