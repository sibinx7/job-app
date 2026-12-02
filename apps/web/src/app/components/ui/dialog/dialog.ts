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

export type BsDialogSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * Modal dialog (Bootstrap `Dialog`, native `<dialog>`).
 * ```html
 * <button bsButton (click)="dlg.show()">Open</button>
 * <bs-dialog #dlg="bsDialog" title="Add skill" size="lg" [(open)]="isOpen">
 *   Body…
 *   <div bsDialogFooter>
 *     <button bsButton theme="secondary" (click)="dlg.hide()">Close</button>
 *     <button bsButton>Save</button>
 *   </div>
 * </bs-dialog>
 * ```
 * Buttons inside with `data-bs-dismiss="dialog"` also close it.
 */
@Component({
  selector: 'bs-dialog',
  exportAs: 'bsDialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog class="dialog" [class]="classes()" [attr.aria-labelledby]="title() ? titleId : null"
      [attr.aria-label]="title() ? null : ariaLabel() || null">
      @if (title() || closeButton()) {
        <div class="dialog-header">
          @if (title()) {
            <h1 class="dialog-title" [id]="titleId">{{ title() }}</h1>
          }
          <ng-content select="[bsDialogHeader]" />
          @if (closeButton()) {
            <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
          }
        </div>
      }
      <div class="dialog-body"><ng-content /></div>
      <ng-content select="[bsDialogFooter]" />
    </dialog>
  `,
  styles: ':host { display: contents; }',
})
export class BsDialog {
  readonly open = model(false);
  readonly title = input('');
  readonly ariaLabel = input('');
  readonly size = input<BsDialogSize>('md');
  /** `true` = always fullscreen; a breakpoint = fullscreen *below* it (e.g. `md` → `md-down:`). */
  readonly fullscreen = input<boolean | BsBreakpoint, boolean | BsBreakpoint | ''>(false, {
    transform: (v) => (v === '' ? true : v),
  });
  readonly scrollable = input(false, { transform: booleanAttribute });
  readonly animation = input<'fade' | 'slide-down' | 'slide-up' | 'none'>('fade');
  /** Clicking the backdrop doesn't close it. */
  readonly staticBackdrop = input(false, { transform: booleanAttribute });
  readonly keyboard = input(true, { transform: booleanAttribute });
  readonly closeButton = input(true, { transform: booleanAttribute });

  readonly shown = output<void>();
  readonly hidden = output<void>();

  protected readonly titleId = bsUniqueId('bs-dialog-title');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly classes = computed(() => {
    const fs = this.fullscreen();
    return cx(
      this.size() !== 'md' && `dialog-${this.size()}`,
      fs === true && 'dialog-fullscreen',
      typeof fs === 'string' && `${fs}-down:dialog-fullscreen`,
      this.scrollable() && 'dialog-scrollable',
      this.animation() === 'none' && 'dialog-instant',
      (this.animation() === 'slide-down' || this.animation() === 'slide-up') && `dialog-${this.animation()}`,
    );
  });

  private readonly instance = injectBsInstance((bs, host) => {
    const el = host.querySelector('dialog')!;
    onBsEvents(el, {
      'shown.bs.dialog': () => {
        this.open.set(true);
        this.shown.emit();
      },
      'hidden.bs.dialog': () => {
        this.open.set(false);
        this.hidden.emit();
      },
    });
    return bs.Dialog.getOrCreateInstance(el, {
      backdrop: this.staticBackdrop() ? 'static' : true,
      keyboard: this.keyboard(),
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

@Directive({ selector: '[bsDialogFooter]', host: { class: 'dialog-footer' } })
export class BsDialogFooter {}
