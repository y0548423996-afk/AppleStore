import { TestBed } from '@angular/core/testing';

import { ServiceCustomers } from './service-customers';

describe('ServiceCustomers', () => {
  let service: ServiceCustomers;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceCustomers);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
