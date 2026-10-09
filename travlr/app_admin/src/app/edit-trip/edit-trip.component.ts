import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnInit {
  editForm: FormGroup;
  loading = true;
  submitting = false;
  errorMessage = '';
  tripCode = '';

  constructor(
    private formBuilder: FormBuilder,
    private tripDataService: TripDataService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.editForm = this.formBuilder.group({
      code: [{ value: '', disabled: true }, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.tripCode = this.route.snapshot.paramMap.get('tripCode') || '';

    if (!this.tripCode) {
      this.loading = false;
      this.errorMessage = 'No trip code was provided.';
      return;
    }

    this.tripDataService.getTrip(this.tripCode).subscribe({
      next: (trip: Trip) => {
        this.editForm.patchValue({
          ...trip,
          start: trip.start ? trip.start.substring(0, 10) : ''
        });

        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Unable to load the selected trip.';
        console.error('Error retrieving trip:', error);
      }
    });
  }

  public onSubmit(): void {
    if (this.editForm.invalid || this.submitting || this.loading) {
      this.editForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    const updatedTrip: Trip = {
      ...this.editForm.getRawValue(),
      code: this.tripCode
    };

    this.tripDataService.updateTrip(updatedTrip).subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigate(['/']);
      },
      error: (error) => {
        this.submitting = false;
        this.errorMessage = 'Unable to save the trip changes.';
        console.error('Error updating trip:', error);
      }
    });
  }
}