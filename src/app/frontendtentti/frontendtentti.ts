import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionModule } from '@angular/material/expansion';
import { map, Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';

@Component({
  imports: [MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionModule,CommonModule,
            ReactiveFormsModule,
            MatButtonModule, 
            MatFormFieldModule, 
            MatInputModule, 
            MatCheckboxModule,
            MatSelectModule,
            MatRadioModule,
            MatDatepickerModule,
            MatNativeDateModule,
            ],
  selector: 'app-frontendtentti',
  styleUrl: './frontendtentti.css',
  templateUrl:'./frontendtentti.html',
})
export class Frontendtentti {  
  private httpClient = inject(HttpClient);
  private frontendinfo: Array<any> = [
    {
      id: 1,
      title: 'Disa',
      author: 'Satu Rämö',
      type: 'Kovakantinen, suomi',
      price: 29.95,
      quantity: 0,
      src: 'https://www.suomalainen.com/cdn/shop/files/9789510508565_1-disa.jpg'
    },
    {
      id: 2,
      title: 'Pitkä aukea',
      author: 'Tommi Kinnunen',
      type: 'Kovakantinen, suomi',
      price: 31.95,
      quantity: 0,
      src: 'https://www.suomalainen.com/cdn/shop/files/9789510516805_1-pitkaaukea.jpg'
    },
    {
      id: 3,
      title: 'Tatu ja Patu, syömään!',
      author: 'Aino Havukainen / Sami Toivonen',
      type: 'Kovakantinen, suomi',
      price: 14.95,
      quantity: 0,
      src: 'https://www.suomalainen.com/cdn/shop/files/9789511518624_1-tatu-japatu-syomaan.jpg'
    }
  ];

  getData(): Array<any> {
    return this.frontendinfo;
  }
  displayValue=0;

  addOne(){
   // this.displayValue = this.frontendinfo.quantity;
    this.displayValue++;
  }
  minusOne(){
    this.displayValue--;
  }
  profileForm: FormGroup;
constructor(){
  this.profileForm = new FormGroup({
    firstName: new FormControl('Anna',[Validators.required, 
    Validators.minLength(2),Validators.pattern('^[a-öA-Ö]*$')]),
    lastName: new FormControl('Kivi',[Validators.required, 
    Validators.minLength(2),Validators.pattern('^[a-öA-Ö]*$')]),
    osoite: new FormControl('osoite',[Validators.required, 
    Validators.minLength(2)]),
    kaupunki: new FormControl('kaupunki',[Validators.required, 
    Validators.minLength(2)]),
    puhelin: new FormControl('puhelin',[Validators.required, 
    Validators.minLength(8),Validators.pattern('[0-9]{8}')]),
    email: new FormControl('email',[Validators.required, Validators.email]),
    accept: new FormControl(false, [Validators.required])
    });

}

get firstName() { 
    return this.profileForm.get('firstName'); 
}
get lastName() {
    return this.profileForm.get('lastName'); 
}
get osoite() {
    return this.profileForm.get('osoite'); 
} 
get email() {
    return this.profileForm.get('email'); 
}
accept() {
    return this.profileForm.get('accept'); 
}
get kaupunki(){
  return this.profileForm.get('kaupunki');
}

get puhelin(){
  return this.profileForm.get('puhelin');
}
onSubmit() {
      console.log('profileForm.value:',+this.profileForm.value);
      console.log('profileForm.value: '+this.profileForm.value.firstName);
      console.log('profileForm.valid: '+this.profileForm.valid);
      this.profileForm.reset();
    }
}



