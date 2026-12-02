import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BS_HOST_BLOCK } from '../core/bootstrap';

export interface BsBreadcrumbItem {
  label: string;
  /** Router link; omitted for the current page. */
  link?: string | readonly unknown[];
}

/**
 * The last item is treated as the current page.
 * ```html
 * <bs-breadcrumb [items]="[{ label: 'Home', link: '/' }, { label: 'Jobs' }]" />
 * ```
 */
@Component({
  selector: 'bs-breadcrumb',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav [attr.aria-label]="ariaLabel()">
      <ol class="breadcrumb">
        @for (item of items(); track $index; let last = $last) {
          <li class="breadcrumb-item" [attr.aria-current]="last ? 'page' : null">
            @if (item.link && !last) {
              <a class="breadcrumb-link" [routerLink]="item.link">{{ item.label }}</a>
            } @else {
              <span class="breadcrumb-link" [class.active]="last">{{ item.label }}</span>
            }
          </li>
          @if (!last) {
            <li class="breadcrumb-divider" aria-hidden="true">{{ divider() }}</li>
          }
        }
      </ol>
    </nav>
  `,
  styles: BS_HOST_BLOCK,
})
export class BsBreadcrumb {
  readonly items = input.required<readonly BsBreadcrumbItem[]>();
  /** Text divider such as `/`. Empty uses Bootstrap's chevron. */
  readonly divider = input('');
  readonly ariaLabel = input('breadcrumb');
}
