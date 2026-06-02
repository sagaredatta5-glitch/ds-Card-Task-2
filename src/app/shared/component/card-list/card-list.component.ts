import { Component, OnInit } from '@angular/core';
import { Icard } from '../../model/card';
import { CardService } from '../../service/card.service';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmationComponent } from '../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-card-list',
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.scss']
})
export class CardListComponent implements OnInit {


  cardarry:Array<Icard> = []
  constructor(private _cardservice:CardService,private _snackbar:SnackbarService,private _matdilog:MatDialog) { }

  ngOnInit(): void {
this._cardservice.fetchdata()
.subscribe({
  next:data=>{
    this.cardarry=data
  },
  error:err=>{
    console.log(err);
    
  }
})
  }


  onremove(post:string){
let configmat = new MatDialogConfig()
configmat.width='400px',
configmat.data=`Are You Sure Remove Data`,
configmat.disableClose=true

let matdilog = this._matdilog.open(GetconfirmationComponent,configmat)
matdilog.afterClosed().subscribe(isconfirm=>{
  if(isconfirm){
this._cardservice.onremovecard(post)
.subscribe({
  next:data=>{
this._snackbar.opensnackbar(data.msg)
  },
  error:err=>{
    this._snackbar.opensnackbar(err)
  }
})
  }
})


  }

  onedit(card:Icard){
    this._cardservice.editcard(card)
  }

}
