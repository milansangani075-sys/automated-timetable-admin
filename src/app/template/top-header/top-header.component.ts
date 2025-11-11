import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/serices/auth.service';
import { DataService } from 'src/app/serices/data.service';

@Component({
  selector: 'app-top-header',
  templateUrl: './top-header.component.html',
  styleUrls: ['./top-header.component.css']
})
export class TopHeaderComponent implements OnInit {

  
  isLoading : boolean = false;
  
  isAlertBox : any = ''
  AlertBoxMessage : any = {title: '', message : ''}
  
  user : any = null
  isLogin : boolean = false;

  isUpdateSown : boolean = false

  constructor(
    private _Auth : AuthService,
    private _Service : DataService
  ) {}

  ngOnInit(): void {

    this._Service.isLoading.subscribe(isLoading => this.isLoading = isLoading)
    this._Service.AlertBoxMessage.subscribe(AlertBoxMessage => this.AlertBoxMessage = AlertBoxMessage)
    this._Service.isAlertBox.subscribe(isAlertBox => this.isAlertBox = isAlertBox)

    this._Auth.isCheckActiveUser.subscribe(status => this.isLogin = status)

    this.user = this._Auth.getUser()
    if(this.user) {
      this._Auth.isActionActiveUser(true)
    }

  }

  logout() {
    this._Auth.logout()
  }

  hideAlert() {
    this._Service.hideAlert()
  }

  getProgressBarWidth() {
    return this._Service.progressBarWidth;
  }

  startProgressBar() {
    this._Service.startProgressBar();
  }

  stopProgressBar() {
    this._Service.stopProgressBar();
  }

  // ShowUpdateModel() {
  //   this._Service.viewUpdateModal(true)
  // }

  handleConfirm(result: boolean) {
    if (this._Service.confirmResolve) {
      this._Service.confirmResolve(result); // Send result back to caller
      this._Service.confirmResolve = null; // Clean up
    }
    this._Service.hideAlert(); // Hide the box
  }
}
