import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/serices/auth.service';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.css']
})
export class TopBarComponent implements OnInit {
  user : any = {};

  constructor(
    private _Auth: AuthService
  ) { }

  ngOnInit(): void {

    this.user = this._Auth.getUser()

  }

  logout() {
    this._Auth.logout();
  }

}
