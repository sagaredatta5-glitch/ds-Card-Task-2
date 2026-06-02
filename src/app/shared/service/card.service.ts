import { Injectable } from '@angular/core';
import { Icard, Ires } from '../model/card';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CardService {

private editobj$ : Subject<Icard> = new  Subject<Icard>()

editobsrvable = this.editobj$ as Observable<Icard>

  cardsArr:Array<Icard> = [
  {
    id: 'C301',
    title: 'Google',
    content: 'Google is a leading technology company known for its search engine, cloud services, and Android platform.'
  },
  {
    id: 'C302',
    title: 'Microsoft',
    content: 'Microsoft develops software products like Windows, Office, Azure, and various enterprise solutions.'
  },
  {
    id: 'C303',
    title: 'Amazon',
    content: 'Amazon is one of the world’s largest e-commerce and cloud computing companies.'
  },
  {
    id: 'C304',
    title: 'Apple',
    content: 'Apple is famous for innovative products such as the iPhone, MacBook, iPad, and Apple Watch.'
  },
  {
    id: 'C305',
    title: 'Netflix',
    content: 'Netflix is a global streaming platform offering movies, TV shows, documentaries, and original content.'
  }
];


  constructor() { }

editcard(card:Icard){
  this.editobj$.next(card)
}


  fetchdata():Observable<Icard[]>{
return of (this.cardsArr)
  }

onaddposts(post:Icard):Observable<Ires<Icard>>{
  this.cardsArr.push(post)
  return of ({
    msg:`New Post Added Successfully!!!`,
    data:post
  })
}

onremovecard(post:string):Observable<Ires<Icard>>{
  let getindex = this.cardsArr.findIndex(t=>t.id===post)
  let postr = this.cardsArr.splice(getindex,1)
  return of({
    msg:`Post Removed Successfully!!!`,
    data:postr[0]
  })
}

onupdated(card:Icard):Observable<Ires<Icard>>{
  let getindex = this.cardsArr.findIndex(t=>t.id===card.id)
  this.cardsArr[getindex]=card
  return of ({
    msg:`Post Updated Successfully!!!`,
    data:card
  })
}
  
}
