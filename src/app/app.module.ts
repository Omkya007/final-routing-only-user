import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { UserDashComponent } from './shared/components/user-dash/user-dash.component';
import { ProdDashComponent } from './shared/components/prod-dash/prod-dash.component';
import { FairDashComponent } from './shared/components/fair-dash/fair-dash.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { HomeComponent } from './shared/components/home/home.component';
import { GetConfrimComponent } from './shared/components/get-confrim/get-confrim.component';
import { UserFormComponent } from './shared/components/user-dash/user-form/user-form.component';
import { UserDetailsComponent } from './shared/components/user-dash/user-details/user-details.component';
import { ProdFormComponent } from './shared/components/prod-dash/prod-form/prod-form.component';
import { ProdDetailsComponent } from './shared/components/prod-dash/prod-details/prod-details.component';
import { FairCardComponent } from './shared/components/fair-dash/fair-card/fair-card.component';
import { FairDetailsComponent } from './shared/components/fair-dash/fair-details/fair-details.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SnackbarService } from './shared/services/snackbar.service';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthComponent } from './shared/components/auth/auth.component';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    UserDashComponent,
    ProdDashComponent,
    FairDashComponent,
    HomeComponent,
    GetConfrimComponent,
    UserFormComponent,
    UserDetailsComponent,
    ProdFormComponent,
    ProdDetailsComponent,
    FairCardComponent,
    FairDetailsComponent,
    AuthComponent,
    
    
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    HttpClientModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
