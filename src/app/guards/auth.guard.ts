import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { catchError ,map} from 'rxjs/operators';
import { of } from 'rxjs';
import { AuthService } from '../serices/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private authService : AuthService){}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      return this.authService._isLoggedin().pipe(
        map((response : any) => {
          this.authService.setUser(response)
          return true;
        }),
        catchError((err) => {
          // console.log(err)
          
          this.authService.logout();
          return of(false);
        })
      );
  }
  
}
