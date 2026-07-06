import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CandidateFooter } from './candidate-footer';

describe('CandidateFooter', () => {
  let component: CandidateFooter;
  let fixture: ComponentFixture<CandidateFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CandidateFooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CandidateFooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
