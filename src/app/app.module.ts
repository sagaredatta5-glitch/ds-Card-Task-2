import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CardDashbordComponent } from './shared/component/card-dashbord/card-dashbord.component';
import { CardFormComponent } from './shared/component/card-form/card-form.component';
import { CardListComponent } from './shared/component/card-list/card-list.component';
import { FormsModule } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatDialogModule} from '@angular/material/dialog';
import {MatCardModule} from '@angular/material/card';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { GetconfirmationComponent } from './shared/component/getconfirmation/getconfirmation.component';

@NgModule({
  declarations: [
    AppComponent,
    CardDashbordComponent,
    CardFormComponent,
    CardListComponent,
    GetconfirmationComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatCardModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
