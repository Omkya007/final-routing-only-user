import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { SnackbarService } from '../../services/snackbar.service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {

  loginForm!:FormGroup
  signUpForm!:FormGroup
  isAlready:boolean=true
  constructor(
    private _auth:AuthService,
    private _snack:SnackbarService,
    private _route:Router
  ) { }

  ngOnInit(): void {
    this.login()
    this.signUp()
  }

  login(){
    this.loginForm=new FormGroup({
      email:new FormControl(null,[Validators.required]),
      password:new FormControl(null,[Validators.required])
    })
  }

  signUp(){
    this.signUpForm=new FormGroup({
      email:new FormControl(null,[Validators.required]),
      password:new FormControl(null,[Validators.required]),
      userRole:new FormControl(null,[Validators.required])
    })
  }

  onLogin(){
    if(this.loginForm.valid){
      let Obj=this.loginForm.value

      this._auth.login(Obj).subscribe({
        next:res=>{
          this._auth.saveToken(res.token)
          this._auth.saveUserRole(res.userRole)
          console.log(res);
          console.log(localStorage.getItem('userRole'))
          

          this._snack.open(res.message)
          this._route.navigate(['home'])
        },error:err=>{
          this._snack.open(err.error.message)
        }
      })
    }
  }

  onSign(){
    if(this.signUpForm.valid){
      let val=this.signUpForm.value

      this._auth.sign(val).subscribe({
        next:res=>{
         this._snack.open(res.message)
        },error:err=>{
          this._snack.open(err.error.message)
        }
      })
    }
  }

}
