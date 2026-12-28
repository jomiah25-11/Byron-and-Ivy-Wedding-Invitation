import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurDayComponent } from './our-day.component';

describe('OurDayComponent', () => {
  let component: OurDayComponent;
  let fixture: ComponentFixture<OurDayComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(OurDayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
