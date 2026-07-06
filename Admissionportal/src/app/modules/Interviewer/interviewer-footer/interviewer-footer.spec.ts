import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterviewerFooter } from './interviewer-footer';

describe('InterviewerFooter', () => {
  let component: InterviewerFooter;
  let fixture: ComponentFixture<InterviewerFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterviewerFooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InterviewerFooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
