import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PeopleService, Person } from '../../services/people.service';

@Component({
  selector: 'app-list-people',
  templateUrl: './list-people.component.html',
  styleUrls: ['./list-people.component.css']
})
export class ListPeopleComponent implements OnInit {
  people: Person[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private peopleService: PeopleService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadPeople();
  }

  loadPeople(): void {
    this.loading = true;
    this.error = null;
    this.peopleService.getAllPeople().subscribe(
      (data: Person[]) => {
        this.people = data;
        this.loading = false;
      },
      (error) => {
        console.error('Error loading people:', error);
        this.error = 'Failed to load people. Make sure the backend is running.';
        this.loading = false;
      }
    );
  }

  editPerson(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/edit', id]);
    }
  }

  deletePerson(id: number | undefined): void {
    if (id && confirm('Are you sure you want to delete this person?')) {
      this.peopleService.deletePerson(id).subscribe(
        () => {
          this.loadPeople();
        },
        (error) => {
          console.error('Error deleting person:', error);
          this.error = 'Failed to delete person.';
        }
      );
    }
  }
}
