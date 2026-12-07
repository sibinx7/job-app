
import {
  Directive,
  ElementRef,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Renderer2,
  SimpleChanges,
} from '@angular/core';
import { AbstractControl, FormGroupDirective } from '@angular/forms';
import { EMPTY, merge, Observable, Subscription } from 'rxjs';

@Directive({
  selector: '[generalFormError]',
  standalone: true,
})
export class GeneralFormErrorDirective
  implements OnInit, OnChanges, OnDestroy {

  @Input() generalFormError: AbstractControl | null = null;
  @Input() controlSubmitted = false;
  @Input() label: string | null = null;

  private subscription?: Subscription;

  // Parent [formGroup] — lets us react to submit without relying on change detection
  private formDir = inject(FormGroupDirective, { optional: true });

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) { }

  ngOnInit(): void {
    this.watchControl();
    this.updateError();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['generalFormError']) {
      this.watchControl();
    }

    if (changes['controlSubmitted'] || changes['generalFormError']) {
      this.updateError();
    }
  }

  private watchControl(): void {
    this.subscription?.unsubscribe();

    if (!this.generalFormError) {
      this.updateError();
      return;
    }

    const submit$: Observable<unknown> = this.formDir ? this.formDir.ngSubmit : EMPTY;

    this.subscription = merge(
      this.generalFormError.valueChanges as Observable<unknown>,
      this.generalFormError.statusChanges as Observable<unknown>,
      submit$,
    ).subscribe(() => this.updateError());
  }

  private updateError(): void {
    this.renderer.setProperty(
      this.el.nativeElement,
      'textContent',
      this.getError(),
    );
  }

  private getError(): string {
    const control = this.generalFormError;

    const submitted = this.controlSubmitted || !!this.formDir?.submitted;

    if (!control || !submitted || !control.errors) {
      return '';
    }

    if (control.hasError('required')) {
      return `${this.label} is required`;
    }

    if (control.hasError('minlength')) {
      return `${this.label} is too short`;
    }

    if (control.hasError('maxlength')) {
      return `${this.label} is too long`;
    }

    if (control.hasError('email')) {
      return `Enter a valid ${this.label}`;
    }

    if (control.hasError('pattern')) {
      return `${this.label} is invalid`;
    }

    return '';
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
