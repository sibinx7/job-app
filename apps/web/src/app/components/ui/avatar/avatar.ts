import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BsTheme, cx, themeClass } from '../core/bootstrap';

export type BsAvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type BsAvatarStatus = 'online' | 'offline' | 'busy' | 'away';

/**
 * ```html
 * <bs-avatar src="/me.jpg" alt="Me" status="online" />
 * <bs-avatar theme="primary">SX</bs-avatar>
 * ```
 */
@Component({
  selector: 'bs-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (src()) {
      <img class="avatar-img" [src]="src()" [alt]="alt()" />
    } @else {
      <ng-content />
    }
    @if (status()) {
      <span class="avatar-status" [class]="'status-' + status()" role="img" [attr.aria-label]="status()"></span>
    }
  `,
  host: {
    class: 'avatar',
    '[class]': 'classes()',
  },
})
export class BsAvatar {
  readonly src = input<string | null>();
  readonly alt = input('');
  readonly size = input<BsAvatarSize>('md');
  /** Background for initials avatars. */
  readonly theme = input<BsTheme>();
  readonly subtle = input(false, { transform: booleanAttribute });
  readonly status = input<BsAvatarStatus>();

  protected readonly classes = computed(() =>
    cx(
      this.size() !== 'md' && `avatar-${this.size()}`,
      themeClass(this.theme()),
      this.subtle() && 'avatar-subtle',
    ),
  );
}

/**
 * Overlapping group of avatars: `<bs-avatar-stack size="sm"><bs-avatar …/>…</bs-avatar-stack>`.
 * Bootstrap 6 lays the stack out with `row-reverse` (so earlier avatars overlap later ones):
 * write them right-to-left, e.g. a "+5" count first.
 */
@Component({
  selector: 'bs-avatar-stack',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    class: 'avatar-stack',
    '[class]': 'size() === "md" ? "" : "avatar-stack-" + size()',
  },
})
export class BsAvatarStack {
  readonly size = input<BsAvatarSize>('md');
}
