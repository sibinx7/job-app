import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
} from '@angular/core';
import { booleanOrBreakpoint, BsTheme, responsiveClass, themeClass } from '../core/bootstrap';

/**
 * Items up to and including `active` are highlighted.
 * `<bs-stepper [steps]="['Account', 'Profile', 'Done']" [(active)]="step" horizontal clickable />`
 */
@Component({
  selector: 'bs-stepper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (step of steps(); track $index; let i = $index) {
      @if (clickable()) {
        <a role="button" href="#" class="stepper-item" [class]="itemTheme()" [class.active]="i <= active()"
          [attr.aria-current]="i === active() ? 'step' : null" (click)="select($event, i)">{{ step }}</a>
      } @else {
        <div role="listitem" class="stepper-item" [class]="itemTheme()" [class.active]="i <= active()"
          [attr.aria-current]="i === active() ? 'step' : null">{{ step }}</div>
      }
    }
  `,
  host: {
    class: 'stepper',
    role: 'list',
    '[class]': 'classes()',
  },
})
export class BsStepper {
  readonly steps = input.required<readonly string[]>();
  /** Index of the current step. */
  readonly active = model(0);
  /** `true`, or a breakpoint to switch to horizontal from that width up. */
  readonly horizontal = input(false, { transform: booleanOrBreakpoint });
  readonly theme = input<BsTheme>();
  readonly clickable = input(false, { transform: booleanAttribute });

  protected readonly itemTheme = computed(() => themeClass(this.theme()));
  protected readonly classes = computed(() => responsiveClass(this.horizontal(), 'stepper-horizontal'));

  protected select(event: Event, index: number): void {
    event.preventDefault();
    this.active.set(index);
  }
}
