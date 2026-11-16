import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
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
    Validators.minLength(2),Validators.pattern('^[0-9]{6}-[0-9]{3}[A-Z]$')]),
    email: new FormControl('email',[Validators.required, Validators.email]),
    password: new FormControl('',[Validators.required, Validators.minLength(6)]),
    password2: new FormControl('',[Validators.required, Validators.minLength(6)]),
    accept: new FormControl(false, [Validators.requiredTrue])
    }, { validators: this.passwordsMatchValidator });

}

private passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
    const password2Control = group.get('password2');
    const password2 = password2Control?.value;

    const errors = password2Control?.errors ?? {};
    if (!password || !password2 || password === password2) {
        if ('passwordMismatch' in errors) {
            const { passwordMismatch, ...remainingErrors } = errors;
            password2Control?.setErrors(
                Object.keys(remainingErrors).length ? remainingErrors : null,
                { emitEvent: false }
            );
        }
        return null;
    }

    password2Control?.setErrors({ ...errors, passwordMismatch: true }, { emitEvent: false });
    return { passwordMismatch: true };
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
get passwordMismatch() {
    return this.profileForm.hasError('passwordMismatch') &&
    (!!this.password?.touched || !!this.password?.dirty ||
     !!this.password2?.touched || !!this.password2?.dirty);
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
