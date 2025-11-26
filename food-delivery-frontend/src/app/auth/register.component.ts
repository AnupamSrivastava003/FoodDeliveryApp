import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService, RegisterRequest } from '../core/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TokenStorageService } from '../core/token-storage.service';
import { RouterModule } from '@angular/router';
@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
     form: any;
  loading = false;
  error = '';

 

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private tokenStorage: TokenStorageService,
    private router: Router
  ) {
     this.form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    role: ['CUSTOMER']
  });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.value as RegisterRequest;

    this.auth.register(payload).subscribe({
      next: (res) => {
        this.tokenStorage.saveToken(res.token);
        this.tokenStorage.saveRole(res.role);
        this.router.navigate(['/restaurants']);
      },
      error: (err) => {
        this.error = err.error?.message || 'Registration failed.';
      }
    });
  }
}
