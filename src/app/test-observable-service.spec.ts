import { TestBed } from '@angular/core/testing';
import { TestObservableService } from './test-observable-service';

describe('TestObservableService', () => {
  let service: TestObservableService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TestObservableService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
