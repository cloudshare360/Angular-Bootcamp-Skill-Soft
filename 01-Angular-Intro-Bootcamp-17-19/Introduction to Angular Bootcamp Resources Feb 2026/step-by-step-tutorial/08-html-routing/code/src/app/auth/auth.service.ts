import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  user$!: Observable<any>;

  constructor(private http: HttpClient) {}

  login(userData: any): Observable<boolean> {
    const userName = userData.userName;
    const password = userData.password;
    let isLoggedIn = false;
    const subject = new Subject<boolean>();

    this.user$ = this.http.get<any[]>('http://localhost:4201/employees', {
      params: { username: userName }
    });
    this.user$.subscribe(data => {
      if (data[0]) {
        if (userName === data[0].username && password === data[0].password) {
          localStorage.setItem('validuser', userName);
          isLoggedIn = true;
        } else {
          isLoggedIn = false;
        }
      } else {
        isLoggedIn = false;
      }
      subject.next(isLoggedIn);
    });
    return subject.asObservable();
  }
}
