import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  input,
  model,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { BS_HOST_BLOCK, bsUniqueId, cx } from '../core/bootstrap';

/** A single pane of `<bs-tabs>`. Its content is rendered by the parent. */
@Component({
  selector: 'bs-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-template #content><ng-content /></ng-template>',
})
export class BsTab {
  readonly title = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly content = viewChild.required<TemplateRef<unknown>>('content');
}

/**
 * Tabs with panes, managed in Angular (no Bootstrap JS needed). Arrow keys, Home and End move between tabs.
 * ```html
 * <bs-tabs variant="pills" [(selectedIndex)]="tab">
 *   <bs-tab title="Profile">…</bs-tab>
 *   <bs-tab title="Settings">…</bs-tab>
 * </bs-tabs>
 * ```
 */
@Component({
  selector: 'bs-tabs',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="navClasses()" role="tablist" [attr.aria-orientation]="vertical() ? 'vertical' : null">
      @for (tab of tabs(); track tab; let i = $index) {
        <button type="button" class="nav-link" role="tab" [id]="id + '-tab-' + i"
          [class.active]="i === selectedIndex()" [attr.aria-selected]="i === selectedIndex()"
          [attr.aria-controls]="id + '-pane-' + i" [attr.tabindex]="i === selectedIndex() ? null : -1"
          [disabled]="tab.disabled()" (click)="select(i)" (keydown)="onKeydown($event, i)">
          {{ tab.title() }}
        </button>
      }
    </div>
    <div class="tab-content" [class.flex-grow-1]="vertical()">
      @for (tab of tabs(); track tab; let i = $index) {
        <div class="tab-pane" role="tabpanel" tabindex="0" [id]="id + '-pane-' + i"
          [attr.aria-labelledby]="id + '-tab-' + i" [class.active]="i === selectedIndex()" [class.show]="i === selectedIndex()"
          [class.tab-pane-instant]="instant()">
          <ng-container [ngTemplateOutlet]="tab.content()" />
        </div>
      }
    </div>
  `,
  styles: BS_HOST_BLOCK,
  host: {
    '[class.d-flex]': 'vertical()',
    '[class.align-items-start]': 'vertical()',
    '[class.gap-3]': 'vertical()',
  },
})
export class BsTabs {
  readonly variant = input<'tabs' | 'pills' | 'underline'>('tabs');
  /** Vertical pills on the side. */
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly fill = input(false, { transform: booleanAttribute });
  readonly instant = input(false, { transform: booleanAttribute });
  readonly selectedIndex = model(0);

  protected readonly tabs = contentChildren(BsTab);
  protected readonly id = bsUniqueId('bs-tabs');

  protected readonly navClasses = computed(() =>
    cx(
      'nav',
      `nav-${this.vertical() ? 'pills' : this.variant()}`,
      this.vertical() && 'nav-pills-vertical',
      this.fill() && 'nav-fill',
      !this.vertical() && 'mb-3',
    ),
  );

  select(index: number): void {
    if (!this.tabs()[index]?.disabled()) this.selectedIndex.set(index);
  }

  protected onKeydown(event: KeyboardEvent, index: number): void {
    const tabs = this.tabs();
    const keys: Record<string, number> = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    };
    let next: number | undefined;
    if (event.key === 'Home') next = tabs.findIndex((t) => !t.disabled());
    else if (event.key === 'End') next = tabs.length - 1 - [...tabs].reverse().findIndex((t) => !t.disabled());
    else if (keys[event.key]) {
      next = index;
      do next = (next + keys[event.key] + tabs.length) % tabs.length;
      while (tabs[next].disabled() && next !== index);
    }
    if (next === undefined || next < 0) return;
    event.preventDefault();
    this.select(next);
    const buttons = (event.currentTarget as HTMLElement).parentElement?.children;
    (buttons?.[next] as HTMLElement | undefined)?.focus();
  }
}
