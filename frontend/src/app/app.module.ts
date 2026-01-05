import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { ListPeopleComponent } from './components/list-people/list-people.component';
import { EditPeopleComponent } from './components/edit-people/edit-people.component';
import { PeopleService } from './services/people.service';

@NgModule({
  declarations: [
    AppComponent,
    ListPeopleComponent,
    EditPeopleComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [PeopleService],
  bootstrap: [AppComponent]
})
export class AppModule { }
