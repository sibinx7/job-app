import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  Injectable,
  input,
  model,
  numberAttribute,
  output,
  signal,
  WritableSignal,
} from '@angular/core';
import { BS_HOST_BLOCK, BsTheme, cx, injectBsInstance, onBsEvents, themeClass } from '../core/bootstrap';

/**
 * ```html
 * <bs-toast title="Saved" subtitle="just now" [(open)]="saved">Your job was posted.</bs-toast>
 * ```
 * For app-wide notifications use `BsToastService` + `<bs-toaster />`.
 */
@Component({
  selector: 'bs-toast',
  exportAs: 'bsToast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (title()) {
      <div class="toast-header">
        <ng-content select="[bsToastIcon]" />
        <strong class="me-auto">{{ title() }}</strong>
        @if (subtitle()) {
          <small>{{ subtitle() }}</small>
        }
        @if (closeButton()) {
          <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
        }
      </div>
    }
    <div class="d-flex">
      <div class="toast-body flex-grow-1"><ng-content /></div>
      @if (!title() && closeButton()) {
        <button type="button" class="btn-close me-3 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      }
    </div>
  `,
  styles: BS_HOST_BLOCK,
  host: {
    class: 'toast',
    'aria-atomic': 'true',
    '[attr.role]': 'polite() ? "status" : "alert"',
    '[attr.aria-live]': 'polite() ? "polite" : "assertive"',
    '[class]': 'classes()',
  },
})
export class BsToast {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly open = model(false);
  readonly title = input('');
  readonly subtitle = input('');
  readonly autohide = input(true, { transform: booleanAttribute });
  readonly delay = input(5000, { transform: numberAttribute });
  readonly theme = input<BsTheme>();
  readonly translucent = input(false, { transform: booleanAttribute });
  readonly instant = input(false, { transform: booleanAttribute });
  readonly closeButton = input(true, { transform: booleanAttribute });
  /** Non-critical message: `role="status"` + `aria-live="polite"`. */
  readonly polite = input(false, { transform: booleanAttribute });

  readonly shown = output<void>();
  readonly hidden = output<void>();

  protected readonly classes = computed(() =>
    cx(
      themeClass(this.theme()),
      this.translucent() && 'toast-translucent',
      this.instant() && 'toast-instant',
    ),
  );

  private readonly instance = injectBsInstance((bs, host) => {
    onBsEvents(host, {
      'shown.bs.toast': () => {
        this.open.set(true);
        this.shown.emit();
      },
      'hidden.bs.toast': () => {
        this.open.set(false);
        this.hidden.emit();
      },
    });
    return bs.Toast.getOrCreateInstance(host, { autohide: this.autohide(), delay: this.delay() });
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
}

export type BsToastPlacement =
  | 'top-start'
  | 'top-center'
  | 'top-end'
  | 'middle-center'
  | 'bottom-start'
  | 'bottom-center'
  | 'bottom-end'
  | 'static';

const PLACEMENT_CLASSES: Record<BsToastPlacement, string> = {
  'top-start': 'top-0 start-0',
  'top-center': 'top-0 start-50 translate-middle-x',
  'top-end': 'top-0 end-0',
  'middle-center': 'top-50 start-50 translate-middle',
  'bottom-start': 'bottom-0 start-0',
  'bottom-center': 'bottom-0 start-50 translate-middle-x',
  'bottom-end': 'bottom-0 end-0',
  static: 'position-static',
};

/** Stacks toasts and pins them to a corner of the viewport. */
@Component({
  selector: 'bs-toast-container',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    class: 'toast-container',
    '[class]': 'classes()',
  },
})
export class BsToastContainer {
  readonly placement = input<BsToastPlacement>('bottom-end');
  protected readonly classes = computed(() =>
    this.placement() === 'static'
      ? PLACEMENT_CLASSES.static
      : `position-fixed p-3 ${PLACEMENT_CLASSES[this.placement()]}`,
  );
}

export interface BsToastOptions {
  message: string;
  title?: string;
  subtitle?: string;
  theme?: BsTheme;
  /** ms; default 5000. */
  delay?: number;
  autohide?: boolean;
  polite?: boolean;
}

export interface BsToastEntry extends BsToastOptions {
  id: number;
  open: WritableSignal<boolean>;
}

/**
 * App-wide notifications. Place `<bs-toaster />` once (e.g. in `app.html`), then:
 * `inject(BsToastService).show({ title: 'Saved', message: 'Job posted', theme: 'success' })`
 */
@Injectable({ providedIn: 'root' })
export class BsToastService {
  private nextId = 0;
  private readonly entries = signal<BsToastEntry[]>([]);
  readonly toasts = this.entries.asReadonly();

  show(options: BsToastOptions): number {
    const id = ++this.nextId;
    this.entries.update((list) => [...list, { ...options, id, open: signal(true) }]);
    return id;
  }

  /** Starts the hide animation; the entry is removed once hidden. */
  dismiss(id: number): void {
    this.entries().find((t) => t.id === id)?.open.set(false);
  }

  /** @internal called by `<bs-toaster>` after the toast is hidden. */
  remove(id: number): void {
    this.entries.update((list) => list.filter((t) => t.id !== id));
  }
}

@Component({
  selector: 'bs-toaster',
  imports: [BsToast, BsToastContainer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <bs-toast-container [placement]="placement()">
      @for (toast of service.toasts(); track toast.id) {
        <bs-toast [(open)]="toast.open" [title]="toast.title ?? ''" [subtitle]="toast.subtitle ?? ''"
          [theme]="toast.theme" [delay]="toast.delay ?? 5000" [autohide]="toast.autohide ?? true"
          [polite]="toast.polite ?? false" (hidden)="service.remove(toast.id)">
          {{ toast.message }}
        </bs-toast>
      }
    </bs-toast-container>
  `,
})
export class BsToaster {
  protected readonly service = inject(BsToastService);
  readonly placement = input<BsToastPlacement>('bottom-end');
}
