import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/serices/auth.service';
import { DataService } from 'src/app/serices/data.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  hasError : any = false;
  termConditionCheck : any = true;
  hasErrorCondition : any = '';
  isLoad : boolean = false;
  isPWDShow: boolean = false

  constructor(
    private _Service : DataService,
    private _Router : Router,
    private _Auth : AuthService
  ) { }

  ngOnInit() {}

  validateEmail(email: string) {
    var re = /\S+@\S+\.\S+/;
    return re.test(email);
  }

  _doSignup( form : any ) {

    this.isLoad = true;
    this.hasError = false;
    this.hasErrorCondition = ""

    if(!form.valid) {
      this.isLoad = false;
      this.hasError = true;
      this.hasErrorCondition = "Please fill all the details properly."
      // this._Service.__notify('Oops! Please enter valid form fill and try again.','error');
      return false;
    }
    
    if(!this.validateEmail(form.value.email)) {
      this.isLoad = false;
      this.hasError = true;
      this.hasErrorCondition = "Invalid email id!!"
      // this._Service.ShowAlert('Oops! Please enter valid email.','error');
      return false;
    }


    // console.log(form)
    var data = {
      name : form.value.name,
      email : form.value.email,
      password : form.value.password,
    }

    this._Service.__post("/add/user", data).subscribe(
      async (response: any) => {

        this._Auth.setToken(response.token);
        this._Auth.setUser(response);
        this._Auth.setAuthID(response._id);
        
        this.isLoad = false;
        this.hasError = false;
        this.hasErrorCondition = ""

        this._Router.navigateByUrl('/clients');

      },
      (error: any) => {
        this.isLoad = false;
        this.hasError = error;
        this.hasErrorCondition = error
      }
    )

  }
}
