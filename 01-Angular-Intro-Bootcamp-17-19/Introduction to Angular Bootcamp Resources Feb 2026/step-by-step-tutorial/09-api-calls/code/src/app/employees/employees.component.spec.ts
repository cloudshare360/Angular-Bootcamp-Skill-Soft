import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EmployeesComponent } from './employees.component';

describe('EmployeesComponent', () => {
  let component: EmployeesComponent;
  let httpMock: HttpTestingController;
  let fixture: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [EmployeesComponent, HttpClientTestingModule]
    });
    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(EmployeesComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => httpMock.verify());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch employees on init', () => {
    fixture.detectChanges();
    const req = httpMock.expectOne('http://localhost:4201/employees');
    expect(req.request.method).toBe('GET');
    req.flush([{ username: 'Axle', password: '1234' }]);
    expect(component.employees$).toBeTruthy();
  });
});
