import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterviewerHeader } from './interviewer-header';

describe('InterviewerHeader', () => {
  let component: InterviewerHeader;
  let fixture: ComponentFixture<InterviewerHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterviewerHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InterviewerHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
