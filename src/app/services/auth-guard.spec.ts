import { TestBed } from '@angular/core/testing';
import { authGuard } from './auth-guard';

describe('authGuard', () => {
  let service: typeof authGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(authGuard);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
