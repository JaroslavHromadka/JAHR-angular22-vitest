import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomListComponent } from './custom-list-component';

describe('CustomListComponent', () => {
  let component: CustomListComponent<unknown>;
  let fixture: ComponentFixture<CustomListComponent<unknown>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
