import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {

  user = {
    name: "Anupam Srivastava",
    email: "anupam@example.com",
    role: "Customer"
  };

}
