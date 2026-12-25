import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [],
  templateUrl: './employees.component.html',
  styles: ``
})
export class EmployeesComponent implements OnInit {
  employees$!: Observable<any>;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.employees$ = this.http.get('http://localhost:3000/employees');
    console.log(this.employees$);
  }
}
//


