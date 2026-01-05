import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListPeopleComponent } from './components/list-people/list-people.component';
import { EditPeopleComponent } from './components/edit-people/edit-people.component';

const routes: Routes = [
  {
    path: '',
    component: ListPeopleComponent
  },
  {
    path: 'list',
    component: ListPeopleComponent
  },
  {
    path: 'edit/:id',
    component: EditPeopleComponent
  },
  {
    path: 'create',
    component: EditPeopleComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
