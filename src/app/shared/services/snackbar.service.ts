import { Injectable } from '@angular/core';
import {MatSnackBar, MatSnackBarConfig} from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
    private _snack:MatSnackBar
  ) { }

  open(msg:string){
    let snack:MatSnackBarConfig={
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:3000
    }
    this._snack.open(msg,'close',snack)
  }
}
