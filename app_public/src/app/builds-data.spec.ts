import { TestBed } from '@angular/core/testing';
import { BuildsData } from './builds-data';

describe('BuildsData', () => {
  let service: BuildsData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuildsData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
