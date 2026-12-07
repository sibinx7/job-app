
import { Component, ElementRef, ViewChild } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormGroupDirective,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { GeneralFormErrorDirective } from '../../directives/general-form-error/general-form-error';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, GeneralFormErrorDirective, JsonPipe],
  selector: 'app-skill-modal-form',
  styleUrl: './skill-modal-form.scss',
  templateUrl: './skill-modal-form.html',
})
export class SkillModalForm {
  @ViewChild('addSkillsDialog')
  dialog!: ElementRef<HTMLDialogElement>;

  @ViewChild(FormGroupDirective)
  formDir!: FormGroupDirective;

  skillTypeOptions = [
    { key: 1, value: 'Language' },
    { key: 2, value: 'Framework' },
  ];

  skillForm = new FormGroup({
    skillType: new FormControl<number | null>(
      null,
      Validators.required,
    ),
    skillName: new FormControl<string | null>(
      null,
      Validators.required,
    ),
    skillDescription: new FormControl<string | null>(
      null,
      Validators.required,
    ),
  });

  open(): void {
    // resetForm() also clears the directive's `submitted` flag (plain reset() does not)
    this.formDir.resetForm();
    this.dialog.nativeElement.showModal();
  }

  close(): void {
    this.dialog.nativeElement.close();
  }

  handleSkillSubmit(): void {
    this.skillForm.markAllAsTouched();

    console.log('Form submitted:', this.skillForm.value);
    console.log('Form errors:', this.skillForm.controls);

    if (this.skillForm.invalid) {
      return;
    }

    // Call API here
  }
}
