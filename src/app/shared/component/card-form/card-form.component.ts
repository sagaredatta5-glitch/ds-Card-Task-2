import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { CardService } from '../../service/card.service';
import { Icard } from '../../model/card';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-card-form',
  templateUrl: './card-form.component.html',
  styleUrls: ['./card-form.component.scss']
})
export class CardFormComponent implements OnInit {
isineditmode:boolean=false
geteditobj!:Icard
@ViewChild('cardform') cardform!:NgForm
  constructor(private _cardservice:CardService,private _snackbar:SnackbarService) { }

  ngOnInit(): void {

    this._cardservice.editobsrvable
    .subscribe({
      next:data=>{
        this.cardform.form.patchValue(data)
        this.isineditmode=true
        this.geteditobj=data
      }
    })
  }

  onsubmit(){
if(this.cardform.valid){
  let cardobj:Icard={
    ...this.cardform.value,
    id:Date.now().toString()
  }
this._cardservice.onaddposts(cardobj)
.subscribe({
  next:data=>{
    this._snackbar.opensnackbar(data.msg)
    this.cardform.reset()
  },
  error:err=>{
    console.log(err);
    
  }
})

}
  }

  onupdate(){
    if(this.cardform.valid){
      let updatedobj:Icard={
        ...this.cardform.value,
        id:this.geteditobj.id
      }

      this._cardservice.onupdated(updatedobj)
      .subscribe({
        next:data=>{
          this._snackbar.opensnackbar(data.msg)
          this.isineditmode=false
          this.cardform.reset()
        },
        error:err=>{
          this._snackbar.opensnackbar(err)
        }
      })
    }
  }

}
