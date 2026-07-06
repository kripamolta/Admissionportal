import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficeFooter } from './office-footer';

describe('OfficeFooter', () => {
  let component: OfficeFooter;
  let fixture: ComponentFixture<OfficeFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfficeFooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OfficeFooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
