import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RegisterComponent } from './register.component';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RegisterComponent, HttpClientTestingModule]
    });
    httpMock = TestBed.inject(HttpTestingController);
    component = TestBed.createComponent(RegisterComponent).componentInstance;
  });

  afterEach(() => httpMock.verify());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form with required validators', () => {
    expect(component.registerForm.controls['userName'].hasError('required')).toBe(true);
    expect(component.registerForm.controls['password'].hasError('required')).toBe(true);
  });

  it('should be invalid when empty', () => {
    expect(component.registerForm.valid).toBe(false);
  });

  it('should be valid when both values filled', () => {
    component.registerForm.setValue({ userName: 'Axle', password: '1234' });
    expect(component.registerForm.valid).toBe(true);
  });

  it('should POST on submit and log created', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    component.registerForm.setValue({ userName: 'Tom', password: 'pass' });
    component.onSubmit();

    const req = httpMock.expectOne('http://localhost:4201/employees');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ userName: 'Tom', password: 'pass' });
    req.flush({ id: 3, username: 'Tom', password: 'pass' });

    expect(spy).toHaveBeenCalledWith('Created:', { id: 3, username: 'Tom', password: 'pass' });
    spy.mockRestore();
  });

  it('should log error when POST fails', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    component.registerForm.setValue({ userName: 'Tom', password: 'pass' });
    component.onSubmit();

    const req = httpMock.expectOne('http://localhost:4201/employees');
    req.flush('boom', { status: 500, statusText: 'Server Error' });

    expect(spy).toHaveBeenCalledWith('Error:', expect.anything());
    spy.mockRestore();
  });
});
