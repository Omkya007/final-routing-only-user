import { Component, OnInit } from '@angular/core';
import { UserServiceService } from '../../services/user-service.service';
import { Iuser } from '../../modules/user';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-dash',
  templateUrl: './user-dash.component.html',
  styleUrls: ['./user-dash.component.scss']
})
export class UserDashComponent implements OnInit {

  userArr:Array<Iuser>=[]
  constructor(
    private _userS:UserServiceService,
    private _active:ActivatedRoute
  ) { 

    this.userArr=this._active.snapshot.data['userObj']
    
  }

  ngOnInit(): void {
    // this.fetchUser()
  }

  fetchUser(){
    this._userS.fetchallUser().subscribe({
      next:data=>{
        this.userArr=data
        console.log(this.userArr);
        
      },error(err) {
        console.log(err);
        
      },
    })
  }



}
