import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { TripListingComponent } from './trip-listing.component';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';
import { provideRouter } from '@angular/router';

describe('TripListingComponent', () => {
  let component: TripListingComponent;
  let fixture: ComponentFixture<TripListingComponent>;

  const mockTrips: Trip[] = [
    {
      code: 'TEST001',
      name: 'Mock Reef Adventure',
      length: '7 nights',
      start: '2027-10-09',
      resort: 'Test Island Resort',
      perPerson: '$2,099',
      image: 'reef1.jpg',
      description: 'First mock trip.'
    },
    {
      code: 'TEST002',
      name: 'Mock Island Getaway',
      length: '5 nights',
      start: '2027-11-15',
      resort: 'Island Paradise Resort',
      perPerson: '$1,799',
      image: 'reef2.jpg',
      description: 'Second mock trip.'
    }
  ];

  const mockTripDataService = {
    getTrips: jasmine.createSpy('getTrips').and.returnValue(of(mockTrips))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripListingComponent],
      providers: [
        provideRouter([]),
        {
          provide: TripDataService,
          useValue: mockTripDataService
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TripListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should retrieve trips from the data service', () => {
    expect(mockTripDataService.getTrips).toHaveBeenCalled();
    expect(component.trips.length).toBe(2);
  });

  it('should display both mock trip cards', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('Mock Reef Adventure');
    expect(element.textContent).toContain('Mock Island Getaway');
  });

  it('should render the correct number of trip cards', () => {
    const element: HTMLElement = fixture.nativeElement;
    const cards = element.querySelectorAll('app-trip-card');

    expect(cards.length).toBe(2);
  });
});