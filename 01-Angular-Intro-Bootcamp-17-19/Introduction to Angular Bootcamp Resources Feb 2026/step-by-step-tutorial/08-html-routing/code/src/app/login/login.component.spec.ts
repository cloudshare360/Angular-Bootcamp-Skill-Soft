import { TestBed } from '@angular/core/testing';
import { HttpTestingController, HttpClientTestingModule } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LoginComponent, HttpClientTestingModule],
      providers: [provideRouter([])]
    });
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    component = TestBed.createComponent(LoginComponent).componentInstance;
    jest.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
  });

  afterEach(() => httpMock.verify());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should run ngOnInit without error', () => {
    expect(() => component.ngOnInit()).not.toThrow();
  });

  it('should create a form with required validators', () => {
    expect(component.loginForm.controls['userName'].hasError('required')).toBe(true);
    expect(component.loginForm.controls['password'].hasError('required')).toBe(true);
  });

  it('should navigate to /home on valid login', () => {
    component.loginForm.setValue({ userName: 'Axle', password: '1234' });
    component.onSubmit();

    const req = httpMock.expectOne(r => r.url === 'http://localhost:4201/employees');
    expect(req.request.params.get('username')).toBe('Axle');
    req.flush([{ username: 'Axle', password: '1234' }]);

    expect(router.navigateByUrl).toHaveBeenCalledWith('/home');
  });

  it('should navigate to /login on invalid credentials', () => {
    component.loginForm.setValue({ userName: 'Axle', password: 'wrong' });
    component.onSubmit();

    const req = httpMock.expectOne(r => r.url === 'http://localhost:4201/employees');
    req.flush([{ username: 'Axle', password: '1234' }]);

    expect(router.navigateByUrl).toHaveBeenCalledWith('/login');
  });

  it('should navigate to /login when no user returned', () => {
    component.loginForm.setValue({ userName: 'ghost', password: 'x' });
    component.onSubmit();

    const req = httpMock.expectOne(r => r.url === 'http://localhost:4201/employees');
    req.flush([]);

    expect(router.navigateByUrl).toHaveBeenCalledWith('/login');
  });
});
