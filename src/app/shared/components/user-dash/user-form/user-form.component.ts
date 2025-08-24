import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { IcanDeactivate } from 'src/app/shared/modules/can';
import { Iuser } from 'src/app/shared/modules/user';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';
import { UserServiceService } from 'src/app/shared/services/user-service.service';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit,IcanDeactivate {

  userForm!:FormGroup
  userId!:string
  isEdit:boolean=false
  isEditObj!:Iuser
  userRole!:string
  constructor(
    private _userS:UserServiceService,
    private _active:ActivatedRoute,
    private _uuid:UuidService,
    private _route:Router,
    private _snack:SnackbarService
  ) { }

  ngOnInit(): void {
    this.cretaNew()
    this.editUser()

    this.userRole=this._active.snapshot.queryParams['userRole']
    console.log(this.userRole);
    
    if(this.userRole && this.userRole=='candidate'){
      this.userForm.disable()
    }
  }


  cretaNew(){
    this.userForm=new FormGroup({
      username:new FormControl(null,[Validators.required]),
      userrole:new FormControl(null,[Validators.required]),
      
    })
  }

  editUser(){
   
    this.userId=this._active.snapshot.params['userId']
    if(this.userId){
      this.isEdit=true
      this._userS.fetchDetails(this.userId).subscribe({
        next:data=>{
          this.isEditObj=data
          this.userForm.patchValue(this.isEditObj)
          
        }
      })
    }
  }

  onAdd(){
    if(this.userForm.valid){
      let userObj:Iuser={...this.userForm.value,userid:this._uuid.generateUuid()}
      console.log(userObj);
      this._userS.addUser(userObj)
      this._route.navigate(['users'])
      this._snack.open(`The user ${userObj.username} has been added successfully`)
      
    }
  }

  onUpdate(){
    if(this.userForm.valid){
      let updated :Iuser={
        ...this.userForm.value,userid:this.userId
      }
      this._userS.updateUser(updated).subscribe({
        next:data=>{
          console.log(data);
          this._route.navigate(['users'])
          this._snack.open(`The user ${updated.username} has been updated successfully`)
          this.isEdit=false
          
        },error:err=>{
          console.log(err);
          
        }
      })
    }
  }
  
  canDeactivate(){
    if(this.userForm.dirty && this.isEdit){
      let getConfirm=confirm(`Are you sure you want to discard the changes`)
      return getConfirm
    }
  return true
  }
}
