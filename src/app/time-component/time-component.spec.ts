import { ComponentFixture, TestBed } from '@angular/core/testing';
import { timeComponent } from './time-component';

describe('TimeComponent', () => {
  let component: timeComponent;
  let fixture: ComponentFixture<timeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [timeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(timeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
