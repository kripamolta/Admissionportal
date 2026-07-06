import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Principalheader } from './principalheader';

describe('Principalheader', () => {
  let component: Principalheader;
  let fixture: ComponentFixture<Principalheader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Principalheader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Principalheader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
