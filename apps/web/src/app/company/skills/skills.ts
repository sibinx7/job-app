import { Component, OnInit, ViewChild } from '@angular/core';
import { SkillModalForm } from '../../components/skill-modal-form/skill-modal-form';

@Component({
  imports: [SkillModalForm],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills implements OnInit {

  constructor() {

  }

  ngOnInit() {
    // 
  }

  @ViewChild('addSkillsDialog') addSkillsDialog!: SkillModalForm;

  onOpenAddSkillsDialog() {
    console.log('Open add skills dialog');
    this.addSkillsDialog.open();
  }


}
