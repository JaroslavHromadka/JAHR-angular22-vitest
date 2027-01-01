import { TestBed } from '@angular/core/testing';
import { TestSpyService } from './test-spy-service';

describe('TestSpyService', () => {
  let service: TestSpyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TestSpyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
