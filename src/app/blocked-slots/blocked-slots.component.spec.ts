import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlockedSlotsComponent } from './blocked-slots.component';

describe('BlockedSlotsComponent', () => {
  let component: BlockedSlotsComponent;
  let fixture: ComponentFixture<BlockedSlotsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BlockedSlotsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlockedSlotsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
