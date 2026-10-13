import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Travlr Getaways Administration';

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  public logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}