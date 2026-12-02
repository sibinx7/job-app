import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  input,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { BsTheme, cx, themeClass } from '../core/bootstrap';

/**
 * ```html
 * <bs-card title="Card title" subtitle="Subtitle" img="/cover.jpg">
 *   <div bsCardHeader>Featured</div>
 *   Body content
 *   <div bsCardFooter>2 days ago</div>
 * </bs-card>
 * ```
 * Set `[body]="false"` to project content (e.g. a flush list group) without the `.card-body` wrapper.
 */
@Component({
  selector: 'bs-card',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #content><ng-content /></ng-template>
    <ng-content select="[bsCardHeader]" />
    @if (img() && imgPosition() !== 'bottom') {
      <img [class]="imgPosition() === 'top' ? 'card-img-top' : 'card-img-' + imgPosition()" [src]="img()" [alt]="imgAlt()" />
    }
    @if (body()) {
      <div class="card-body">
        @if (title()) {
          <h5 class="card-title">{{ title() }}</h5>
        }
        @if (subtitle()) {
          <h6 class="card-subtitle fg-3">{{ subtitle() }}</h6>
        }
        <ng-container [ngTemplateOutlet]="content" />
      </div>
    } @else {
      <ng-container [ngTemplateOutlet]="content" />
    }
    @if (img() && imgPosition() === 'bottom') {
      <img class="card-img-bottom" [src]="img()" [alt]="imgAlt()" />
    }
    <ng-content select="[bsCardFooter]" />
  `,
  host: {
    class: 'card',
    '[class]': 'classes()',
  },
})
export class BsCard {
  readonly title = input('');
  readonly subtitle = input('');
  readonly img = input<string | null>();
  readonly imgAlt = input('');
  /** `start`/`end` produce a horizontal card. */
  readonly imgPosition = input<'top' | 'bottom' | 'start' | 'end'>('top');
  readonly body = input(true, { transform: booleanAttribute });
  readonly theme = input<BsTheme>();
  readonly subtle = input(false, { transform: booleanAttribute });
  readonly translucent = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() =>
    cx(
      themeClass(this.theme()),
      this.subtle() && 'card-subtle',
      this.translucent() && 'card-translucent',
      (this.imgPosition() === 'start' || this.imgPosition() === 'end') && !!this.img() && 'card-row',
    ),
  );
}

@Directive({ selector: '[bsCardHeader]', host: { class: 'card-header' } })
export class BsCardHeader {}

@Directive({ selector: '[bsCardFooter]', host: { class: 'card-footer' } })
export class BsCardFooter {}
