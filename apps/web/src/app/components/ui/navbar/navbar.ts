import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { BS_HOST_BLOCK, BsBreakpoint, bsUniqueId, cx, loadBootstrap } from '../core/bootstrap';

/**
 * Responsive navbar. Below the `expand` breakpoint the content moves into a drawer.
 * ```html
 * <bs-navbar brand="JOB Market" expand="lg">
 *   <ul bsNav class="navbar-nav me-auto">
 *     <li bsNavItem><a bsNavLink routerLink="/" routerLinkActive="active">Home</a></li>
 *   </ul>
 * </bs-navbar>
 * ```
 * Use `<span bsNavbarBrand>…</span>` for custom brand markup.
 */
@Component({
  selector: 'bs-navbar',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav [class]="navClasses()" [attr.data-bs-theme]="colorScheme()">
      <div class="container-fluid">
        <a class="navbar-brand" [routerLink]="brandLink()">
          <ng-content select="[bsNavbarBrand]" />{{ brand() }}
        </a>
        @if (expand() !== 'always') {
          <button class="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer"
            [attr.data-bs-target]="'#' + drawerId" [attr.aria-controls]="drawerId" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon" aria-hidden="true"></span>
          </button>
        }
        <dialog [class]="drawerClasses()" [id]="drawerId" [attr.aria-labelledby]="drawerId + '-label'">
          <div class="drawer-header">
            <h5 class="drawer-title" [id]="drawerId + '-label'">{{ drawerTitle() || brand() }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
          </div>
          <div class="drawer-body"><ng-content /></div>
        </dialog>
      </div>
    </nav>
  `,
  styles: BS_HOST_BLOCK,
})
export class BsNavbar {
  readonly brand = input('');
  readonly brandLink = input<string | readonly unknown[]>('/');
  /** Breakpoint from which links show inline; `always` never collapses, `never` always uses the drawer. */
  readonly expand = input<BsBreakpoint | 'always' | 'never'>('lg');
  readonly drawerPlacement = input<'start' | 'end' | 'top' | 'bottom'>('end');
  readonly drawerTitle = input('');
  /** Background utility class, e.g. `bg-1`, `bg-primary`. */
  readonly bg = input('bg-1');
  readonly colorScheme = input<'light' | 'dark' | null>(null);
  readonly translucent = input(false, { transform: booleanAttribute });

  protected readonly drawerId = bsUniqueId('bs-navbar-drawer');

  protected readonly navClasses = computed(() => {
    const expand = this.expand();
    return cx(
      'navbar',
      expand === 'always' && 'navbar-expand',
      expand !== 'always' && expand !== 'never' && `${expand}:navbar-expand`,
      this.bg(),
      this.translucent() && 'navbar-translucent',
    );
  });
  protected readonly drawerClasses = computed(() => `drawer drawer-${this.drawerPlacement()}`);

  constructor() {
    // Close the mobile drawer after navigating from one of its links.
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const sub = inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        const drawer = host.querySelector('dialog');
        if (drawer?.open) void loadBootstrap().then((bs) => bs.Drawer.getInstance(drawer)?.hide());
      });
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }
}

@Directive({ selector: '[bsNavbarBrand]' })
export class BsNavbarBrand {}
