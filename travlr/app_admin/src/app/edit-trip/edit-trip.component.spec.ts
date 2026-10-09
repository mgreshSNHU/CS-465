import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, ActivatedRoute, Router } from '@angular/router';
import { convertToParamMap } from '@angular/router';
import { of } from 'rxjs';

import { EditTripComponent } from './edit-trip.component';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

describe('EditTripComponent', () => {
  let component: EditTripComponent;
  let fixture: ComponentFixture<EditTripComponent>;
  let router: Router;

  const mockTrip: Trip = {
    code: 'TEST001',
    name: 'Original Reef Adventure',
    length: '7 nights',
    start: '2027-10-09T00:00:00.000Z',
    resort: 'Test Island Resort',
    perPerson: '$2,099',
    image: 'reef1.jpg',
    description: 'An existing trip used for testing.'
  };

  const mockTripDataService = jasmine.createSpyObj(
    'TripDataService',
    ['getTrip', 'updateTrip']
  );

  beforeEach(async () => {
    mockTripDataService.getTrip.and.returnValue(of(mockTrip));
    mockTripDataService.updateTrip.and.returnValue(of(mockTrip));

    await TestBed.configureTestingModule({
      imports: [EditTripComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({
                tripCode: 'TEST001'
              })
            }
          }
        },
        {
          provide: TripDataService,
          useValue: mockTripDataService
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EditTripComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);

    spyOn(router, 'navigate').and.resolveTo(true);

    mockTripDataService.getTrip.calls.reset();
    mockTripDataService.updateTrip.calls.reset();

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the trip using the route parameter', () => {
    expect(component.tripCode).toBe('TEST001');
    expect(mockTripDataService.getTrip).toHaveBeenCalledWith('TEST001');
    expect(component.loading).toBeFalse();
  });

  it('should populate the form with existing trip data', () => {
    expect(component.editForm.get('name')?.value)
      .toBe('Original Reef Adventure');

    expect(component.editForm.get('resort')?.value)
      .toBe('Test Island Resort');

    expect(component.editForm.get('start')?.value)
      .toBe('2027-10-09');
  });

  it('should prevent editing the trip code', () => {
    expect(component.editForm.get('code')?.disabled).toBeTrue();
  });

  it('should reject an invalid update', () => {
    component.editForm.patchValue({
      name: ''
    });

    component.onSubmit();

    expect(component.editForm.invalid).toBeTrue();
    expect(mockTripDataService.updateTrip).not.toHaveBeenCalled();
  });

  it('should submit updated trip information', () => {
    component.editForm.patchValue({
      name: 'Updated Reef Adventure',
      perPerson: '$2,299'
    });

    component.onSubmit();

    expect(mockTripDataService.updateTrip).toHaveBeenCalledWith(
      jasmine.objectContaining({
        code: 'TEST001',
        name: 'Updated Reef Adventure',
        perPerson: '$2,299'
      })
    );

    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });
});