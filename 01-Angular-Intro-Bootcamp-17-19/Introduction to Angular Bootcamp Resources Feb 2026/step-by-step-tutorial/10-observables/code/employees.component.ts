import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

interface Employee {
  username: string;
  password: string;
}

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css'
})
export class EmployeesComponent implements OnInit {
  employees$!: Observable<Employee[]>;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.employees$ = this.http.get<Employee[]>('http://localhost:4201/employees');
  }
}
