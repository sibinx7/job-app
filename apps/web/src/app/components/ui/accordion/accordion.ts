import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  model,
} from '@angular/core';
import { BsTheme, bsUniqueId, cx, BS_HOST_BLOCK, themeClass } from '../core/bootstrap';

/**
 * Accordion built on native `<details>`/`<summary>` (Bootstrap 6 needs no JS for it).
 *
 * ```html
 * <bs-accordion flush>
 *   <details bsAccordionItem title="Item #1" [(open)]="firstOpen">Body 1</details>
 *   <details bsAccordionItem title="Item #2">Body 2</details>
 * </bs-accordion>
 * ```
 */
@Component({
  selector: 'bs-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  styles: BS_HOST_BLOCK,
  host: {
    class: 'accordion',
    '[class]': 'classes()',
  },
})
export class BsAccordion {
  readonly flush = input(false, { transform: booleanAttribute });
  /** Spaced, card-like items. */
  readonly gap = input(false, { transform: booleanAttribute });
  readonly small = input(false, { transform: booleanAttribute });
  /** Let several items be open at once. */
  readonly alwaysOpen = input(false, { transform: booleanAttribute });
  /** Theme colour applied to open items. */
  readonly theme = input<BsTheme>();

  /** Shared `name` that makes the native `<details>` exclusive. */
  readonly name = bsUniqueId('bs-accordion');

  protected readonly classes = computed(() =>
    cx(
      themeClass(this.theme()),
      this.flush() && 'accordion-flush',
      this.gap() && 'accordion-gap',
      this.small() && 'accordion-sm',
    ),
  );
}

@Component({
  selector: 'details[bsAccordionItem]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <summary class="accordion-header">
      {{ title() }}<ng-content select="[bsAccordionTitle]" />
      <svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m2 5 6 6 6-6" />
      </svg>
    </summary>
    <div class="accordion-body"><ng-content /></div>
  `,
  host: {
    class: 'accordion-item',
    '[attr.name]': 'groupName()',
    '[open]': 'open()',
    '(toggle)': 'onToggle($event)',
  },
})
export class BsAccordionItem {
  private readonly accordion = inject(BsAccordion, { optional: true });

  readonly title = input('');
  readonly open = model(false);

  protected readonly groupName = computed(() =>
    this.accordion && !this.accordion.alwaysOpen() ? this.accordion.name : null,
  );

  protected onToggle(event: Event): void {
    this.open.set((event.target as HTMLDetailsElement).open);
  }
}
