import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Principalfooter } from './principalfooter';

describe('Principalfooter', () => {
  let component: Principalfooter;
  let fixture: ComponentFixture<Principalfooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Principalfooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Principalfooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
