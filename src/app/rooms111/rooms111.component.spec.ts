import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rooms111Component } from './rooms111.component';

describe('Rooms111Component', () => {
  let component: Rooms111Component;
  let fixture: ComponentFixture<Rooms111Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Rooms111Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rooms111Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
