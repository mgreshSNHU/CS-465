import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the application', () => {
    expect(component).toBeTruthy();
  });

  it('should have the correct application title', () => {
    expect(component.title).toBe('Travlr Getaways Administration');
  });

  it('should display the administration heading', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('Travlr Getaways Administration');
  });

  it('should provide a router outlet for navigation', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('router-outlet')).not.toBeNull();
  });
});