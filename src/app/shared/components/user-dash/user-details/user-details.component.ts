import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Iuser } from 'src/app/shared/modules/user';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';
import { UserServiceService } from 'src/app/shared/services/user-service.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {

  userId!:string
  userObj!:Iuser
  constructor(
    private _userS:UserServiceService,
    private _active:ActivatedRoute,
    private _route:Router,
    private _snack:SnackbarService
  ) {

  
   }

  ngOnInit(): void {
    this.singleUser()
  }

  singleUser(){
   this._active.params.subscribe(param=>{
    this.userId=param['userId']
    console.log(this.userId);
    
    if(this.userId){
      this._userS.fetchDetails(this.userId).subscribe({
        next:data=>{
          this.userObj=data
        },error:err=>{
          console.log(err);
          
        }
      })
    }
   })
  }

  onRemove(){
    let getConfirm=confirm(`Are you sure you want to remove user`)
    if(getConfirm){
      this._userS.remove(this.userObj).subscribe({
        next:data=>{
          console.log(data);
          this._route.navigate(['users'])
          this._snack.open(`The user ${this.userObj.username} has been removed successfully`)
        }
      })
    }
  }



}
