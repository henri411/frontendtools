import { TestBed } from '@angular/core/testing';
import { Frontendtettiservice } from './frontendtettiservice';

describe('Frontendtettiservice', () => {
  let service: Frontendtettiservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Frontendtettiservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
