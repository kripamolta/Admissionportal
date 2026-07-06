import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficeLayout } from './office-layout';

describe('OfficeLayout', () => {
  let component: OfficeLayout;
  let fixture: ComponentFixture<OfficeLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfficeLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OfficeLayout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
