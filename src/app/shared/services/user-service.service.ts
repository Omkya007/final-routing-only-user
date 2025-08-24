import { Injectable } from '@angular/core';
import { Iuser } from '../modules/user';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {


   users:Array<Iuser>= [
  {
    username: "john_doe",
    userid: '101',
    userrole:'candidate' ,
    
  },
  {
    username: "jane_smith",
    userid: '102',
    userrole: "candidate",
    
  },
  {
    username: "rahul_kumar",
    userid: '103',
    userrole: "super_admin",
   
  },
  {
    username: "lisa_ray",
    userid: '104',
    userrole: "admin",
    
  }
];
  constructor() { }

  fetchallUser():Observable<Iuser[]>{
    return of(this.users)
  }

  fetchDetails(id:string):Observable<Iuser>{
    let userObj:Iuser=this.users.find(user=> user.userid===id)!
    return of(userObj)
  }

  addUser(userObj:Iuser){
     this.users.push(userObj)
  }


  updateUser(userObj:Iuser):Observable<Iuser>{

    let getIndex =this.users.findIndex(user=> user.userid===userObj.userid)
    this.users[getIndex]=userObj
    return of(userObj)
  }

  remove(userObj:Iuser):Observable<Iuser>{
    let getIndex=this.users.findIndex(user=> user.userid===userObj.userid)
    this.users.splice(getIndex,1)
    return of(userObj)
  }
}
