import { Injectable } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Ilogin, Ireg } from '../modules/auth';
import { Observable } from 'rxjs';
import { Token } from '@angular/compiler';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  Auth_url:string=environment.auth_base;
  constructor(
    private http:HttpClient
  ) { }

  login(userDetails:Ireg):Observable<any>{

    let Login_url=`${this.Auth_url}api/auth/login`
    return this.http.post(Login_url,userDetails)

  }

  sign(userDetails:Ilogin):Observable<any>{

    let Sign_up=`${this.Auth_url}api/auth/register`
    return this.http.post(Sign_up,userDetails)
  }

  saveToken(token:string){
    localStorage.setItem('token',token)
  }

   saveUserRole(userRole:string){
    localStorage.setItem('userRole',userRole)
  }

  getUserrole(){
    return localStorage.getItem('userRole')
  }

  getToken():boolean{
    return !!localStorage.getItem('token')
  }
}
