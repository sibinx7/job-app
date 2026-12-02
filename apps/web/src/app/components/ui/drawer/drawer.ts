import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { BsBreakpoint, bsUniqueId, cx, injectBsInstance, onBsEvents } from '../core/bootstrap';

export type BsDrawerPlacement = 'start' | 'end' | 'top' | 'bottom' | 'fullscreen';

/**
 * Side panel (Bootstrap `Drawer`, the v6 replacement for Offcanvas).
 * ```html
 * <button bsButton (click)="filters.show()">Filters</button>
 * <bs-drawer #filters="bsDrawer" title="Filters" placement="end">…</bs-drawer>
 * ```
 */
@Component({
  selector: 'bs-drawer',
  exportAs: 'bsDrawer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog [class]="classes()" [attr.aria-labelledby]="title() ? titleId : null"
      [attr.aria-label]="title() ? null : ariaLabel() || null">
      @if (title() || closeButton()) {
        <div class="drawer-header">
          @if (title()) {
            <h5 class="drawer-title" [id]="titleId">{{ title() }}</h5>
          }
          @if (closeButton()) {
            <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
          }
        </div>
      }
      <div class="drawer-body"><ng-content /></div>
      <ng-content select="[bsDrawerFooter]" />
    </dialog>
  `,
  styles: ':host { display: contents; }',
})
export class BsDrawer {
  readonly open = model(false);
  readonly title = input('');
  readonly ariaLabel = input('');
  readonly placement = input<BsDrawerPlacement>('start');
  /** Bottom sheet style (use with `placement="bottom"`). */
  readonly sheet = input(false, { transform: booleanAttribute });
  /** Only behave as a drawer below this breakpoint; render inline above it. */
  readonly responsive = input<BsBreakpoint>();
  readonly translucent = input(false, { transform: booleanAttribute });
  readonly instant = input(false, { transform: booleanAttribute });
  readonly staticBackdrop = input(false, { transform: booleanAttribute });
  readonly backdrop = input(true, { transform: booleanAttribute });
  /** Allow page scrolling while open. */
  readonly scroll = input(false, { transform: booleanAttribute });
  readonly keyboard = input(true, { transform: booleanAttribute });
  readonly closeButton = input(true, { transform: booleanAttribute });

  readonly shown = output<void>();
  readonly hidden = output<void>();

  protected readonly titleId = bsUniqueId('bs-drawer-title');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly classes = computed(() =>
    cx(
      this.responsive() ? `${this.responsive()}:drawer` : 'drawer',
      `drawer-${this.placement()}`,
      this.sheet() && 'drawer-sheet',
      this.translucent() && 'drawer-translucent',
      this.instant() && 'drawer-instant',
    ),
  );

  private readonly instance = injectBsInstance((bs, host) => {
    const el = host.querySelector('dialog')!;
    onBsEvents(el, {
      'shown.bs.drawer': () => {
        this.open.set(true);
        this.shown.emit();
      },
      'hidden.bs.drawer': () => {
        this.open.set(false);
        this.hidden.emit();
      },
    });
    return bs.Drawer.getOrCreateInstance(el, {
      backdrop: this.staticBackdrop() ? 'static' : this.backdrop(),
      keyboard: this.keyboard(),
      scroll: this.scroll(),
    });
  });

  constructor() {
    effect(() => {
      const instance = this.instance();
      const open = this.open();
      if (!instance) return;
      const isOpen = this.host.querySelector('dialog')?.open ?? false;
      if (open && !isOpen) void instance.show();
      else if (!open && isOpen) void instance.hide();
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

@Directive({ selector: '[bsDrawerFooter]', host: { class: 'drawer-footer' } })
export class BsDrawerFooter {}
