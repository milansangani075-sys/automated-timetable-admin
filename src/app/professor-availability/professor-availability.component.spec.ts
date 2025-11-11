import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfessorAvailabilityComponent } from './professor-availability.component';

describe('ProfessorAvailabilityComponent', () => {
  let component: ProfessorAvailabilityComponent;
  let fixture: ComponentFixture<ProfessorAvailabilityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProfessorAvailabilityComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfessorAvailabilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
