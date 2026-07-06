import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseApply } from './course-apply';

describe('CourseApply', () => {
  let component: CourseApply;
  let fixture: ComponentFixture<CourseApply>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseApply]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseApply);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
