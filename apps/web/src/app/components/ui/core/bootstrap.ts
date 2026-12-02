import { afterNextRender, DestroyRef, ElementRef, inject, Signal, signal } from '@angular/core';

export type BootstrapModule = typeof import('bootstrap');

export type BsTheme =
  | 'primary'
  | 'accent'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'info'
  | 'inverse';

export type BsBreakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl';

type BsSide = 'top' | 'bottom' | 'left' | 'right' | 'start' | 'end';
/** Floating placement, e.g. `bottom-end`. Responsive strings like `"bottom md:end"` are also accepted. */
export type BsPlacement = BsSide | `${BsSide}-start` | `${BsSide}-end` | (string & {});

let bootstrapModule: Promise<BootstrapModule> | undefined;

/**
 * Lazily loads Bootstrap's ESM entry. `main.ts` imports the same module, so this
 * resolves to the already-initialised instance. Only call it in the browser.
 */
export function loadBootstrap(): Promise<BootstrapModule> {
  return (bootstrapModule ??= import('bootstrap'));
}

let nextId = 0;
export function bsUniqueId(prefix: string): string {
  return `${prefix}-${++nextId}`;
}

/** Joins truthy class names. */
export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}

export function themeClass(theme: BsTheme | null | undefined): string {
  return theme ? `theme-${theme}` : '';
}

/** Input transform for `boolean | breakpoint` inputs: `<x horizontal>` → true, `horizontal="md"` → 'md'. */
export function booleanOrBreakpoint(value: boolean | BsBreakpoint | '' | null | undefined): boolean | BsBreakpoint {
  if (value === '' || value === true) return true;
  if (!value) return false;
  return value;
}

/** `true` → `cls`, `'md'` → `md:cls`, `false` → ''. */
export function responsiveClass(value: boolean | BsBreakpoint, cls: string): string {
  if (value === true) return cls;
  if (!value) return '';
  return `${value}:${cls}`;
}

/**
 * Component stylesheet giving the host `display: block` *inside Bootstrap's lowest layer*,
 * so Bootstrap rules such as `.collapse:not(.show) { display: none }` still win.
 * (Unlayered component CSS would otherwise beat every Bootstrap 6 layer.)
 */
export const BS_HOST_BLOCK = '@layer reboot { :host { display: block; } }';

interface Disposable {
  dispose(): void;
}

/**
 * Creates a Bootstrap plugin instance after the first render (browser only — never
 * during SSR) and disposes it when the component is destroyed.
 * Must be called from an injection context (field initialiser or constructor).
 */
export function injectBsInstance<T extends Disposable>(
  factory: (bs: BootstrapModule, host: HTMLElement) => T,
): Signal<T | undefined> {
  const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const instance = signal<T | undefined>(undefined);
  let destroyed = false;

  inject(DestroyRef).onDestroy(() => {
    destroyed = true;
    instance()?.dispose();
  });

  afterNextRender(() => {
    void loadBootstrap().then((bs) => {
      if (!destroyed) instance.set(factory(bs, host));
    });
  });

  return instance.asReadonly();
}

/**
 * Listens to Bootstrap events (e.g. `hidden.bs.dialog`) fired on `el` itself.
 * Bootstrap events bubble, so events from nested components are ignored.
 */
export function onBsEvents(el: HTMLElement, handlers: Record<string, (event: Event) => void>): void {
  for (const [name, handler] of Object.entries(handlers)) {
    el.addEventListener(name, (event) => {
      if (event.target === el) handler(event);
    });
  }
}
