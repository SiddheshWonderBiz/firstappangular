import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
// ContactComponent handles the contact form logic and validation
@Component({
  selector: 'app-contact',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  // Define the reactive form with validation rules
  myForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern('^\\+?[1-9]\\d{1,14}$'),
    ]),
    message: new FormControl(''),
  });

  // Handle form submission
  onSubmit() {
    if (this.myForm.valid) {
      console.log(this.myForm.value);
      alert('Form Submitted Successfully');
      this.myForm.reset();
    } else {
      alert('Please fill the form correctly.');
    }
  }

  // Getters for form controls
  get name() {
    return this.myForm.get('name');
  }
  get email() {
    return this.myForm.get('email');
  }
  get phone() {
    return this.myForm.get('phone');
  }
  get message() {
    return this.myForm.get('message');
  }
}
