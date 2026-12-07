import {
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  Renderer2,
} from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { Subscription } from 'rxjs';

@Directive({
  selector: '[generalFormError]',
  standalone: true,
})
export class GeneralFormErrorDirective implements OnInit, OnDestroy {
  @Input() generalFormError: AbstractControl | null = null;
  @Input() controlSubmitted: boolean = false;
  @Input() label: string | null = null;

  private subscription?: Subscription;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    this.subscription = this.generalFormError?.valueChanges.subscribe(() => {
      this.renderer.setProperty(this.el.nativeElement, 'textContent', this.getError());
    });

    this.generalFormError?.valueChanges.subscribe(() => {
      this.renderer.setProperty(this.el.nativeElement, 'textContent', this.getError());
    });
  }

  getError(): string {
    if (this.generalFormError?.hasError('required') && this.controlSubmitted) {
      return `${this.label} is required`;
    }
    if (this.generalFormError?.hasError('minlength')) {
      return `${this.label} is too short`;
    }
    if (this.generalFormError?.hasError('maxlength')) {
      return `${this.label} is too long`;
    }
    if (this.generalFormError?.hasError('email')) {
      return `Enter a valid ${this.label}`;
    }
    if (this.generalFormError?.hasError('pattern')) {
      return `${this.label} is invalid`;
    }
    return 'Invalid value';
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
