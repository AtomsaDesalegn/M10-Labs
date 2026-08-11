import { TestBed } from '@angular/core/testing';

import { LiveAsync } from './live-async';

describe('LiveAsync', () => {
  let service: LiveAsync;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LiveAsync);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
