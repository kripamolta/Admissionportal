import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficeHome } from './office-home';

describe('OfficeHome', () => {
  let component: OfficeHome;
  let fixture: ComponentFixture<OfficeHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfficeHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OfficeHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
