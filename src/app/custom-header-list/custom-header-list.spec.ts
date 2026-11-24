import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomHeaderList } from './custom-header-list';

describe('CustomHeaderList', () => {
  let component: CustomHeaderList;
  let fixture: ComponentFixture<CustomHeaderList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomHeaderList],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomHeaderList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
