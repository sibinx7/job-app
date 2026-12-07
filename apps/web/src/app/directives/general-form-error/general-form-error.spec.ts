import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GeneralFormError } from './general-form-error';

describe('GeneralFormError', () => {
  let component: GeneralFormError;
  let fixture: ComponentFixture<GeneralFormError>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneralFormError],
    }).compileComponents();

    fixture = TestBed.createComponent(GeneralFormError);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
