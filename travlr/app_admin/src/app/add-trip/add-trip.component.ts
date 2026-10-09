import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-trip.component.html',
  styleUrl: './add-trip.component.css'
})
export class AddTripComponent {
  addForm: FormGroup;
  submitting = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private tripDataService: TripDataService,
    private router: Router
  ) {
    this.addForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  public onSubmit(): void {
    if (this.addForm.invalid || this.submitting) {
      this.addForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    const newTrip: Trip = this.addForm.value as Trip;

    this.tripDataService.addTrip(newTrip).subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigate(['/']);
      },
      error: (error) => {
        this.submitting = false;

        if (error.status === 409) {
          this.errorMessage = 'A trip with this code already exists.';
        } else {
          this.errorMessage = 'Unable to add the trip. Please try again.';
        }

        console.error('Error adding trip:', error);
      }
    });
  }
}