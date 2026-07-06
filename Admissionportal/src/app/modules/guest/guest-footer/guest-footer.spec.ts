import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestFooter } from './guest-footer';

describe('GuestFooter', () => {
  let component: GuestFooter;
  let fixture: ComponentFixture<GuestFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuestFooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuestFooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
