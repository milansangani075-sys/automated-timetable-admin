import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, Subject } from 'rxjs';
import { DataService } from './data.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private _Service : DataService, 
    private _Router : Router,
    ) { }

  Auth : any = false;
  user : any = {};
  isCheckActiveUser = new Subject<any>();

  _isLoggedin(){
    return this._Service.__post(`/auth/checkauth/`,{})
  }

  setToken(token : string){
    localStorage.setItem('__Milankumar13__Prof__',token);
  }

  setUser(user : any) {
    this.user = user;
    localStorage.setItem('__Milankumar13__Prof__u',JSON.stringify(user));
    this.isActionActiveUser(true);
  }

  // _updateUserAddress(address : any){
  //   this.user = JSON.parse(localStorage.getItem('__Milankumar13__Prof__u'));
  //   this.user['address'] = address;
  //   localStorage.setItem('__Milankumar13__Prof__u',JSON.stringify(this.user));
  // }

  getUser(){
    this.user = localStorage.getItem('__Milankumar13__Prof__u');
    return JSON.parse(this.user);
  }

  getToken(){
    return localStorage.getItem('__Milankumar13__Prof__');
  }

  getAuthID(){
    return localStorage.getItem('__Milankumar13__Prof__I');
  }


  setAuthID(id : string){
    return localStorage.setItem('__Milankumar13__Prof__I',id);
  }

  isAuth(){
    return ( this.getToken() ? true : false);
  }

  _getHeaders(){
    return new HttpHeaders({
      'Authorization' : `${this.getToken()}`
    });
  }

  isActionActiveUser(status = false){
    this.isCheckActiveUser.next(status)
  }

  getActionActiveUser() : Observable<boolean>{
    return this.isCheckActiveUser.asObservable();
  } 

  async logout(){
    this.isActionActiveUser(false);
    // setTimeout(()=>{
    //   this._Service._setFormOpenLogin(false);
    // },500)

    localStorage.removeItem('__Milankumar13__Prof__');
    localStorage.removeItem('__Milankumar13__Prof__I');
    localStorage.removeItem('__Milankumar13__Prof__u');
    // this._Clients.clients = []
    await this._Service.__post('auth/logout/', {})
    this._Router.navigateByUrl('/login');
  }
}
