import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-skill-modal-form',
  styleUrl: './skill-modal-form.scss',
  templateUrl: './skill-modal-form.html',
})
export class SkillModalForm {
  @ViewChild('addSkillsDialog')
  dialog!: ElementRef<HTMLDialogElement>;

  open() {
    this.dialog?.nativeElement?.showModal();
  }

  close() {
    this.dialog?.nativeElement?.close();
  }
}
