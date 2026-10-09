import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { AddTripComponent } from './add-trip.component';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

describe('AddTripComponent', () => {
  let component: AddTripComponent;
  let fixture: ComponentFixture<AddTripComponent>;

  const mockTrip: Trip = {
    code: 'TEST003',
    name: 'Mock Tropical Adventure',
    length: '6 nights',
    start: '2027-12-01',
    resort: 'Tropical Island Resort',
    perPerson: '$1,899',
    image: 'reef3.jpg',
    description: 'A mock trip created during unit testing.'
  };

  const mockTripDataService = jasmine.createSpyObj(
    'TripDataService',
    ['addTrip']
  );

  beforeEach(async () => {
    mockTripDataService.addTrip.and.returnValue(of(mockTrip));

    await TestBed.configureTestingModule({
      imports: [AddTripComponent],
      providers: [
        provideRouter([]),
        {
          provide: TripDataService,
          useValue: mockTripDataService
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AddTripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    mockTripDataService.addTrip.calls.reset();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initially have an invalid form', () => {
    expect(component.addForm.invalid).toBeTrue();
  });

  it('should become valid when all required fields are populated', () => {
    component.addForm.setValue(mockTrip);

    expect(component.addForm.valid).toBeTrue();
  });

  it('should not submit an invalid form', () => {
    component.onSubmit();

    expect(mockTripDataService.addTrip).not.toHaveBeenCalled();
  });

  it('should submit a valid trip through the data service', () => {
    component.addForm.setValue(mockTrip);
    component.onSubmit();

    expect(mockTripDataService.addTrip).toHaveBeenCalledWith(mockTrip);
  });
});