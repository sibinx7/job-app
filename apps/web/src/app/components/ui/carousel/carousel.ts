import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  input,
  numberAttribute,
  output,
} from '@angular/core';
import { BS_HOST_BLOCK, bsUniqueId, injectBsInstance, onBsEvents } from '../core/bootstrap';

/** One slide. `<bs-carousel-item [interval]="2000"><img …/></bs-carousel-item>` */
@Component({
  selector: 'bs-carousel-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  styles: BS_HOST_BLOCK,
  host: {
    class: 'carousel-item',
    '[attr.data-bs-interval]': 'interval()',
  },
})
export class BsCarouselItem {
  /** Per-slide autoplay delay in ms. */
  readonly interval = input<number | null>(null);
}

/**
 * ```html
 * <bs-carousel overlay autoplay [interval]="4000" (slid)="index = $event">
 *   <bs-carousel-item><img class="d-block w-100" src="…" alt="…" /></bs-carousel-item>
 *   <bs-carousel-item><img class="d-block w-100" src="…" alt="…" /></bs-carousel-item>
 * </bs-carousel>
 * ```
 */
@Component({
  selector: 'bs-carousel',
  exportAs: 'bsCarousel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="carousel-inner rounded-5"><ng-content /></div>
    @if (controls() || indicators()) {
      <div [class]="overlay() ? 'carousel-overlay-controls d-flex align-items-center justify-content-between' : 'd-flex align-items-center justify-content-between mt-2'">
        @if (controls()) {
          <button class="btn-icon btn-sm" type="button" [attr.data-bs-target]="'#' + id" data-bs-slide="prev">
            <span class="carousel-icon-prev" aria-hidden="true"></span>
            <span class="visually-hidden">Previous</span>
          </button>
        }
        @if (indicators()) {
          <div class="carousel-indicators">
            @for (item of items(); track item; let i = $index) {
              <button type="button" [attr.data-bs-target]="'#' + id" [attr.data-bs-slide-to]="i"
                [class.active]="i === 0" [attr.aria-current]="i === 0 ? 'true' : null" [attr.aria-label]="'Slide ' + (i + 1)"></button>
            }
          </div>
        }
        @if (controls()) {
          <button class="btn-icon btn-sm" type="button" [attr.data-bs-target]="'#' + id" data-bs-slide="next">
            <span class="carousel-icon-next" aria-hidden="true"></span>
            <span class="visually-hidden">Next</span>
          </button>
        }
      </div>
    }
  `,
  styles: BS_HOST_BLOCK,
  host: {
    class: 'carousel slide',
    '[id]': 'id',
    '[class.carousel-overlay]': 'overlay()',
    '[class.carousel-fade]': 'fade()',
    '[class.carousel-auto]': 'autoWidth()',
    '[class.carousel-center]': 'center()',
  },
})
export class BsCarousel {
  readonly controls = input(true, { transform: booleanAttribute });
  readonly indicators = input(true, { transform: booleanAttribute });
  /** Controls and indicators on top of the slides. */
  readonly overlay = input(false, { transform: booleanAttribute });
  readonly fade = input(false, { transform: booleanAttribute });
  /** Variable-width slides. */
  readonly autoWidth = input(false, { transform: booleanAttribute });
  readonly center = input(false, { transform: booleanAttribute });
  readonly autoplay = input(false, { transform: booleanAttribute });
  readonly interval = input(5000, { transform: numberAttribute });
  readonly ends = input<'loop' | 'wrap' | 'stop'>('loop');
  readonly keyboard = input(true, { transform: booleanAttribute });
  /** Emits the new slide index. */
  readonly slid = output<number>();

  protected readonly items = contentChildren(BsCarouselItem);
  protected readonly id = bsUniqueId('bs-carousel');

  private readonly instance = injectBsInstance((bs, host) => {
    const slides = host.querySelectorAll(':scope > .carousel-inner > .carousel-item');
    if (slides.length && !host.querySelector('.carousel-item.active')) slides[0].classList.add('active');
    onBsEvents(host, {
      'slid.bs.carousel': (e) => this.slid.emit((e as Event & { to: number }).to),
    });
    return bs.Carousel.getOrCreateInstance(host, {
      autoplay: this.autoplay(),
      interval: this.interval(),
      ends: this.ends(),
      keyboard: this.keyboard(),
    });
  });

  next(): void {
    this.instance()?.next();
  }
  prev(): void {
    this.instance()?.prev();
  }
  to(index: number): void {
    this.instance()?.to(index);
  }
  pause(): void {
    this.instance()?.pause();
  }
}
