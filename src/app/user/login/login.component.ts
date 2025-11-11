import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/serices/auth.service';
import { DataService } from 'src/app/serices/data.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  hasError : any = false;
  hasErrorCondition : any = '';
  isLoad : boolean = false;
  isForgotPassword: boolean = false
  isPWDShow: boolean = false

  constructor(
    private _Service : DataService,
    private _Auth : AuthService,
    private _Router : Router
  ) { }

  ngOnInit(): void {
  }

  validateEmail(email : string) {
    var re = /\S+@\S+\.\S+/;
    return re.test(email);
  }

  _doLogin(data : any) {
    this.isLoad = true;

    if(!data.valid) {
      this.isLoad = false;
      // this._Service.__notify('Oops! Please enter valid form fill and try again.','error');
      return false;
    }
    if(!this.validateEmail(data.value.email)) {
      this.isLoad = false;
      this.hasError = true;
      this.hasErrorCondition = "Invalid email id!!"
      return false;
    }

    console.log(data.value)

    this._Service.__post('/login/user/',data.value).subscribe(
      async (response: any) => {
        // Set token

        this._Auth.setToken(response.access);
        this._Auth.setUser(response);
        this._Auth.setAuthID(response.id);

        this.isLoad = false;
        this.hasError = false;
        this.hasErrorCondition = ""
        
        data.reset();
        this._Router.navigateByUrl('/dashboard');
        
      },
      (error: any)=>{
        this.isLoad = false;
        this.hasError = error;
        this.hasErrorCondition = error

      }
    )

  }
  
  _forgotPassword(data : any) {
    this.isLoad = true;

    if(!data.valid) {
      this.isLoad = false;
      // this._Service.__notify('Oops! Please enter valid form fill and try again.','error');
      return false;
    }
    if(!this.validateEmail(data.value.email)) {
      this.isLoad = false;
      this.hasError = true;
      this.hasErrorCondition = "Invalid email id!!"
      return false;
    }

    this._Service.__post('/forget/password', { email: data.value.email } ).subscribe(
      async (response: any) => {
        // Set token
        // console.log(response)

        // this._Service.ShowAlert("Email successfully send.", "Email has been sent to your primary email, Please check your inbox.", 'SuccessNotify')

        // this._Auth.setToken(response.token);
        // this._Auth.setUser(response);
        // this._Auth.setAuthID(response._id);

        this.isLoad = false;
        this.hasError = 'SuccessNotify';
        this.hasErrorCondition = response
        
        // data.reset();
        // this._Router.navigateByUrl('/');
        
      },
      (error: any)=>{
        this.isLoad = false;
        this.hasError = error;
        this.hasErrorCondition = error

      }
    )

  }


}
