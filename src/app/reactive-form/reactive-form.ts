import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';

//ng generate c reactive_form powershelliin luoda komponentti

@Component({
  imports: [CommonModule,
            ReactiveFormsModule,
            MatButtonModule, 
            MatFormFieldModule, 
            MatInputModule, 
            MatCheckboxModule,
            MatSelectModule,
            MatRadioModule,
            MatDatepickerModule,
            MatNativeDateModule ],
            
  selector: 'app-reactive-form',
  styleUrl: './reactive-form.css',
  templateUrl: './reactive-form.html',
})
export class ReactiveForm {
profileForm: FormGroup;
constructor(){
  this.profileForm = new FormGroup({
    firstName: new FormControl('Anna',[Validators.required, 
    Validators.minLength(2),Validators.pattern('^[a-öA-Ö]*$')]),
    lastName: new FormControl('Kivi',[Validators.required, 
    Validators.minLength(2),Validators.pattern('^[a-öA-Ö]*$')]),
    personID: new FormControl('Person id',[Validators.required, 
    Validators.minLength(2),Validators.pattern('^[a-öA-Ö]*$')]),
    accept: new FormControl(false, [Validators.requiredTrue]),
    email: new FormControl('email',[Validators.required, Validators.email]),
    password: new FormControl('password',[Validators.required, Validators.minLength(6)]),
    password2: new FormControl('password2',[Validators.required, Validators.minLength(6)])
  });

}
get firstName() {
    return this.profileForm.get('firstName'); 
}
get lastName() {
    return this.profileForm.get('lastName'); 
}
get personID() {
    return this.profileForm.get('personID'); 
} 
get email() {
    return this.profileForm.get('email'); 
}
get password() {
    return this.profileForm.get('password'); 
}
get password2() {
    return this.profileForm.get('password2'); 
}
get accept() {
    return this.profileForm.get('accept'); 
}
onSubmit() {
      console.log('profileForm.value:',+this.profileForm.value);
      console.log('profileForm.value: '+this.profileForm.value.firstName);
      console.log('profileForm.valid: '+this.profileForm.valid);
      this.profileForm.reset();
    }
}
