import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  userName = '';
  userAge = '';
  userEmail = '';
  userPassword = '';

}
