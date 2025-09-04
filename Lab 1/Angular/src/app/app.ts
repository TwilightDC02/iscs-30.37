import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
})
export class App {
  formInfo = new FormGroup({
    email: new FormControl('', Validators.email), // Handles email validation
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    phoneNumber: new FormControl('', Validators.pattern('[0-9]{4}-[0-9]{3}-[0-9]{4}'))  // Handles phone number validation
  })

  handleSubmit(){
    console.log(this.formInfo.value);
  }
}
