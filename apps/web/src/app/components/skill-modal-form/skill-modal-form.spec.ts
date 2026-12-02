import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkillModalForm } from './skill-modal-form';

describe('SkillModalForm', () => {
  let component: SkillModalForm;
  let fixture: ComponentFixture<SkillModalForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillModalForm],
    }).compileComponents();

    fixture = TestBed.createComponent(SkillModalForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
