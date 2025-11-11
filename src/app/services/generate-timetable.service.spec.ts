import { TestBed } from '@angular/core/testing';

import { GenerateTimetableService } from './generate-timetable.service';

describe('GenerateTimetableService', () => {
  let service: GenerateTimetableService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GenerateTimetableService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
