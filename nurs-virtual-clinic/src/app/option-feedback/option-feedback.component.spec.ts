import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OptionFeedbackComponent } from './option-feedback.component';

describe('OptionFeedbackComponent', () => {
  let component: OptionFeedbackComponent;
  let fixture: ComponentFixture<OptionFeedbackComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OptionFeedbackComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OptionFeedbackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
