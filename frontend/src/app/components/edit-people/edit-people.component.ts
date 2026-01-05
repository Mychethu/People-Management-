import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PeopleService, Person } from '../../services/people.service';

@Component({
  selector: 'app-edit-people',
  templateUrl: './edit-people.component.html',
  styleUrls: ['./edit-people.component.css']
})
export class EditPeopleComponent implements OnInit {
  form: FormGroup;
  loading = false;
  error: string | null = null;
  success = false;
  isEditMode = false;
  personId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private peopleService: PeopleService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.personId = parseInt(id, 10);
      this.loadPerson(this.personId);
    }
  }

  loadPerson(id: number): void {
    this.loading = true;
    this.peopleService.getPerson(id).subscribe(
      (person: Person) => {
        this.form.patchValue(person);
        this.loading = false;
      },
      (error) => {
        console.error('Error loading person:', error);
        this.error = 'Failed to load person.';
        this.loading = false;
      }
    );
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.error = 'Please fill in all required fields correctly.';
      return;
    }

    this.loading = true;
    this.error = null;
    this.success = false;

    const person: Person = this.form.value;

    if (this.isEditMode && this.personId) {
      this.peopleService.updatePerson(this.personId, person).subscribe(
        () => {
          this.success = true;
          setTimeout(() => {
            this.router.navigate(['/list']);
          }, 1500);
        },
        (error) => {
          console.error('Error updating person:', error);
          this.error = 'Failed to update person.';
          this.loading = false;
        }
      );
    } else {
      this.peopleService.createPerson(person).subscribe(
        () => {
          this.success = true;
          setTimeout(() => {
            this.router.navigate(['/list']);
          }, 1500);
        },
        (error) => {
          console.error('Error creating person:', error);
          this.error = 'Failed to create person.';
          this.loading = false;
        }
      );
    }
  }

  cancel(): void {
    this.router.navigate(['/list']);
  }
}
