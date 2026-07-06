import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficeHeader } from './office-header';

describe('OfficeHeader', () => {
  let component: OfficeHeader;
  let fixture: ComponentFixture<OfficeHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfficeHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OfficeHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
