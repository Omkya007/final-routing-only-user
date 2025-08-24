import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class UserRoleGuard implements CanActivate {
  constructor(
    private _auth:AuthService,
    private _snack:SnackbarService
  ){

  }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
      let arrUser:Array<string>=route.data['userRole']
      let loginUser:string=this._auth.getUserrole()!

      if(arrUser.includes(loginUser)){
        return true
      }else{
        this._snack.open(`You are not an authrised user`)
        return false
      }
  }
  
}
