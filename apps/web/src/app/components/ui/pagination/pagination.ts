import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  numberAttribute,
} from '@angular/core';
import { BsTheme, cx, BS_HOST_BLOCK, themeClass } from '../core/bootstrap';

/**
 * `<bs-pagination [totalPages]="20" [(page)]="page" size="sm" align="center" />`
 * Pages are 1-based. Long ranges are collapsed with ellipses.
 */
@Component({
  selector: 'bs-pagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav [attr.aria-label]="ariaLabel()">
      <ul class="pagination" [class]="classes()">
        <li class="page-item" [class.disabled]="current() <= 1">
          <button type="button" class="page-link" [disabled]="current() <= 1" (click)="go(current() - 1)">
            {{ previousLabel() }}
          </button>
        </li>
        @for (p of pages(); track $index) {
          @if (p === null) {
            <li class="page-item disabled"><span class="page-link">…</span></li>
          } @else {
            <li class="page-item" [class.active]="p === current()">
              <button type="button" class="page-link" [attr.aria-current]="p === current() ? 'page' : null" (click)="go(p)">
                {{ p }}
              </button>
            </li>
          }
        }
        <li class="page-item" [class.disabled]="current() >= totalPages()">
          <button type="button" class="page-link" [disabled]="current() >= totalPages()" (click)="go(current() + 1)">
            {{ nextLabel() }}
          </button>
        </li>
      </ul>
    </nav>
  `,
  styles: BS_HOST_BLOCK,
})
export class BsPagination {
  readonly totalPages = input.required({ transform: numberAttribute });
  readonly page = model(1);
  /** Page buttons shown around the current page on each side. */
  readonly siblings = input(1, { transform: numberAttribute });
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly align = input<'start' | 'center' | 'end'>('start');
  readonly theme = input<BsTheme>();
  readonly previousLabel = input('Previous');
  readonly nextLabel = input('Next');
  readonly ariaLabel = input('Pagination');

  protected readonly current = computed(() =>
    Math.min(Math.max(1, this.page()), Math.max(1, this.totalPages())),
  );

  /** Page numbers with `null` for ellipses, e.g. [1, null, 4, 5, 6, null, 20]. */
  protected readonly pages = computed<(number | null)[]>(() => {
    const total = Math.max(1, this.totalPages());
    const cur = this.current();
    const wanted = new Set<number>([1, total]);
    for (let p = cur - this.siblings(); p <= cur + this.siblings(); p++) {
      if (p > 1 && p < total) wanted.add(p);
    }
    const sorted = [...wanted].sort((a, b) => a - b);
    const out: (number | null)[] = [];
    sorted.forEach((p, i) => {
      const prev = sorted[i - 1];
      if (prev !== undefined && p - prev === 2) out.push(prev + 1);
      else if (prev !== undefined && p - prev > 2) out.push(null);
      out.push(p);
    });
    return out;
  });

  protected readonly classes = computed(() =>
    cx(
      this.size() !== 'md' && `pagination-${this.size()}`,
      this.align() !== 'start' && `justify-content-${this.align()}`,
      themeClass(this.theme()),
    ),
  );

  go(page: number): void {
    const next = Math.min(Math.max(1, page), this.totalPages());
    if (next !== this.current()) this.page.set(next);
  }
}
