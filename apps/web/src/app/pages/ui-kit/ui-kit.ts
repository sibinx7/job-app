import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BS_UI, BsToastService } from '../../components/ui';

/** Live examples of every Bootstrap 6 wrapper in components/ui. */
@Component({
  selector: 'app-ui-kit',
  imports: [BS_UI, RouterLink],
  templateUrl: './ui-kit.html',
  styleUrl: './ui-kit.scss',
})
export class UiKit {
  private readonly toasts = inject(BsToastService);

  protected readonly dialogOpen = signal(false);
  protected readonly collapseOpen = signal(false);
  protected readonly toastOpen = signal(false);
  protected readonly page = signal(4);
  protected readonly step = signal(1);
  protected readonly tab = signal(0);
  protected readonly slide = signal(0);
  protected readonly progress = signal(40);
  protected readonly chips = signal(['Angular', 'NestJS', 'TypeScript']);
  protected readonly log = signal<string[]>([]);

  protected note(message: string): void {
    this.log.update((l) => [message, ...l].slice(0, 5));
  }

  protected removeChip(chip: string): void {
    this.chips.update((list) => list.filter((c) => c !== chip));
  }

  protected notify(): void {
    this.toasts.show({ title: 'Saved', message: 'Job post published.', theme: 'success', subtitle: 'just now' });
  }
}
