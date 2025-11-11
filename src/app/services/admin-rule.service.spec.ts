import { TestBed } from '@angular/core/testing';

import { AdminRuleService } from './admin-rule.service';

describe('AdminRuleService', () => {
  let service: AdminRuleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminRuleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
