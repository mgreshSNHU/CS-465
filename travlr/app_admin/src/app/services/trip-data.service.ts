import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { Storage } from '../storage';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {
  private apiUrl = 'http://localhost:3000/api/trips';

  private getAuthHeaders(): HttpHeaders {
    const token = this.storage.getToken();

    return new HttpHeaders({
      Authorization: `Bearer ${token || ''}`
    });
  }

  constructor(
  private http: HttpClient,
  private storage: Storage
) {}

  // GET: Retrieve all trips
  public getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.apiUrl);
  }

  // POST: Create a new trip
  public addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(
      this.apiUrl,
      trip,
      { headers: this.getAuthHeaders() }
    );
  }

  // GET: Retrieve individual trip
  public getTrip(code: string): Observable<Trip> {
    return this.http.get<Trip[]>(
      `${this.apiUrl}/${encodeURIComponent(code)}`
    ).pipe(
      map((trips: Trip[]) => {
        if (trips.length === 0) {
          throw new Error(`Trip ${code} was not found`);
        }

        return trips[0];
      })
    );
  }

  // UPDATE: Revise individual trip data
  public updateTrip(trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(
      `${this.apiUrl}/${encodeURIComponent(trip.code)}`,
      trip,
      { headers: this.getAuthHeaders() }
    );
  }
}