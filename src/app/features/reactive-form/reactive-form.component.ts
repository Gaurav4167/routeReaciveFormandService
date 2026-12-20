import { state } from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.sass']
})
export class ReactiveFormComponent implements OnInit {

  signUpForm !: FormGroup
  states: string[] = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
];
  constructor() { }

  ngOnInit(): void {
    this.formCreate();
    // console.log(this.signUpForm)
    console.log(this.getCurrentPassword())
  }

  formCreate(){
    this.signUpForm = new FormGroup({
      fName : new FormControl('Gaurav', [Validators.required, Validators.pattern('^[a-zA-Z]+$')], []),
      lName : new FormControl(null, [Validators.required, Validators.pattern('^[a-zA-Z]+$')]),
      gender : new FormControl(null, [Validators.required]),
      email : new FormControl(null, [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
      dob : new FormControl(null, [Validators.required]),
      isAddressSame : new FormControl({value : false, disabled : true})
,
      contact : new FormControl(null, [Validators.required]),
      address : new FormGroup({
        current : new FormGroup({
          street : new FormControl(null, [Validators.required]),
          city : new FormControl(null, [Validators.required]),
          state : new FormControl(null, [Validators.required]),
          pincode : new FormControl(null, [Validators.required])
        }),
        permanent : new FormGroup({
          street : new FormControl(null, [Validators.required]),
          city : new FormControl(null, [Validators.required]),
          state : new FormControl(null, [Validators.required]),
          pincode : new FormControl(null, [Validators.required])
        })
      }),
      // isAddressSame : new FormControl(true)
    })
  }

  getCurrentPassword() {

    return (this.signUpForm.get('address')?.get('current') as FormGroup)?.controls
  }



}
