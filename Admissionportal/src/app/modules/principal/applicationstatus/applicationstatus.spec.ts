import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Applicationstatus } from './applicationstatus';

describe('Applicationstatus', () => {
  let component: Applicationstatus;
  let fixture: ComponentFixture<Applicationstatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Applicationstatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Applicationstatus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
