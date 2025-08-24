import { Injectable } from '@angular/core';
import {
  Router, Resolve,
  RouterStateSnapshot,
  ActivatedRouteSnapshot
} from '@angular/router';
import { Observable, of } from 'rxjs';
import { UserServiceService } from './user-service.service';
import { Iuser } from '../modules/user';

@Injectable({
  providedIn: 'root'
})
export class UserResolverResolver implements Resolve<Array<Iuser> |Iuser> {
  constructor(
    private _userS:UserServiceService
  ){

  }
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<Array<Iuser> |Iuser>{
    
    let userId=route.paramMap.get('userId')

    if(userId){
      return this._userS.fetchDetails(userId)
    }else{
      return this._userS.fetchallUser()
    }
  }
}
