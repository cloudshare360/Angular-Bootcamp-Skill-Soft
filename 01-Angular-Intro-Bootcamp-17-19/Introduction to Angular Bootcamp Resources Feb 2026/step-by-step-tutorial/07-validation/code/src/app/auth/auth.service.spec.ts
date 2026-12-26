import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    globalThis.localStorage.clear();
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(AuthService);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return true and store user on valid credentials', (done) => {
    service.login({ userName: 'Axle', password: '1234' }).subscribe(valid => {
      expect(valid).toBe(true);
      expect(localStorage.getItem('validuser')).toBe('Axle');
      done();
    });
    const req = httpMock.expectOne(r => r.url === 'http://localhost:4201/employees');
    expect(req.request.params.get('username')).toBe('Axle');
    req.flush([{ username: 'Axle', password: '1234' }]);
  });

  it('should return false on mismatched password', (done) => {
    service.login({ userName: 'Axle', password: 'nope' }).subscribe(valid => {
      expect(valid).toBe(false);
      expect(localStorage.getItem('validuser')).toBeNull();
      done();
    });
    const req = httpMock.expectOne(r => r.url === 'http://localhost:4201/employees');
    req.flush([{ username: 'Axle', password: '1234' }]);
  });

  it('should return false when no user found', (done) => {
    service.login({ userName: 'ghost', password: 'x' }).subscribe(valid => {
      expect(valid).toBe(false);
      done();
    });
    const req = httpMock.expectOne(r => r.url === 'http://localhost:4201/employees');
    req.flush([]);
  });
});
