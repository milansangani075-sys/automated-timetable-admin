import { Component, OnInit } from '@angular/core';
import { DataService } from '../serices/data.service';
import { AuthService } from '../serices/auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  hasError : any = false;
  hasErrorCondition : any = '';
  isLoad : boolean = false;
  isForgotPassword: boolean = false
  token: string = ''

  constructor(
    private _Service : DataService,
    private _Auth : AuthService,
    private ActivatedRoute: ActivatedRoute,
    private _Router : Router
  ) { }

  ngOnInit(): void {
    this.ActivatedRoute.paramMap.subscribe(params => {
      this.token = String(params.get("token"))
    })

    if(!this.token || this.token == '') {
      this.isLoad = false;
      this.hasError = true;
      this.hasErrorCondition = "Invalid URL or LINK!!"
    }
  }

  _resetPassword(data : any){
    this.isLoad = true;

    if(!data.valid) {
      this.isLoad = false;
      // this._Service.__notify('Oops! Please enter valid form fill and try again.','error');
      return false;
    }

    if(!this.token || this.token == '') {
      this.isLoad = false;
      this.hasError = true;
      this.hasErrorCondition = "Invalid URL or LINK, token not found..!!"
      return false
    }
    
    if(data.value.password != data.value.confirmPassword) {
      this.isLoad = false;
      this.hasError = true;
      this.hasErrorCondition = "Password does not match with confirm password!"
      return false
    }

    var resetData = {
      password: data.value.password,
      token: this.token
    }


    this._Service.__post('/reset/password', resetData).subscribe(
      async response => {
        // Set token
        
        this._Auth.setToken(response.token);
        this._Auth.setUser(response);
        this._Auth.setAuthID(response._id);

        this._Service.ShowAlert("Success", "Your password has been updated.", 'SuccessNotify')
        
        this.isLoad = false;
        this.hasError = false;
        this.hasErrorCondition = ""
        
        data.reset();
        this._Router.navigateByUrl('/');
        
      },
      error=>{
        this.isLoad = false;
        this.hasError = error;
        this.hasErrorCondition = error

      }
    )

  }
}
