import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GeneralFormError } from '../../directives/general-form-error/general-form-error';

@Component({
  imports: [ReactiveFormsModule, GeneralFormError],
  selector: 'app-skill-modal-form',
  styleUrl: './skill-modal-form.scss',
  templateUrl: './skill-modal-form.html',
})
export class SkillModalForm {
  @ViewChild('addSkillsDialog')
  dialog!: ElementRef<HTMLDialogElement>;

  skillFormSubmitted = false;

  skillTypeOptions = [
    {
      key: 1,
      value: 'Language',
    },
    {
      key: 2,
      value: 'Framework',
    },
  ];

  skinForm = new FormGroup({
    skillType: new FormControl<string | null>(null, Validators.required),
    skillName: new FormControl<string | null>(null, Validators.required),
    skillDescription: new FormControl<string | null>(null, Validators.required),
  });

  open() {
    this.dialog?.nativeElement?.showModal();
  }

  close() {
    this.dialog?.nativeElement?.close();
  }

  handleSkillSubmit() {
    // If the form is valid then call API
    console.log('Submit Form', this.skinForm.invalid)
    this.skillFormSubmitted = true;
    if (this.skinForm.invalid) {
      this.skinForm.markAllAsTouched();
      return;
    }
    if (!this.skinForm.invalid) {
    }
  }
}
