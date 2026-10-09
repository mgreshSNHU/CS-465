import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { TripCardComponent } from './trip-card.component';
import { Trip } from '../models/trip';

describe('TripCardComponent', () => {
  let component: TripCardComponent;
  let fixture: ComponentFixture<TripCardComponent>;

  const mockTrip: Trip = {
    code: 'TEST001',
    name: 'Mock Test Adventure',
    length: '7 nights',
    start: '2027-10-09',
    resort: 'Test Island Resort',
    perPerson: '$2,099',
    image: 'reef1.jpg',
    description: 'A mock trip used for Angular component testing.'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripCardComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(TripCardComponent);
    component = fixture.componentInstance;

    component.trip = mockTrip;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the mock trip name', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('Mock Test Adventure');
  });

  it('should display the mock trip details', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('Test Island Resort');
    expect(element.textContent).toContain('7 nights');
    expect(element.textContent).toContain('$2,099');
  });

  it('should link to the correct edit route', () => {
    const element: HTMLElement = fixture.nativeElement;
    const editLink = element.querySelector('a[href="/edit-trip/TEST001"]');

    expect(editLink).not.toBeNull();
  });
});