import { Injectable } from '@angular/core';
import { User } from '../../models/user.model';
import { HttpClient } from '@angular/common/http';
import { of, delay, tap, throwError, BehaviorSubject, Observable } from 'rxjs';
import { LoginRequest, RegisterRequest } from '../../models/auth.model';
import { environment } from '../../environment/environment';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private storageKey: string = 'authUser';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  get currentUser(): Observable<User | null> {
    return this.currentUser$;
  }

  get isAuthenticated(): boolean {
    return !!this.currentUserSubject.value;
  }

  constructor(private http: HttpClient) {
    const authorizedUser = localStorage.getItem(this.storageKey);
    if(authorizedUser){
      this.currentUserSubject.next(JSON.parse(authorizedUser));
    }
   }

   login(credentials: LoginRequest): Observable<User> {

    return this.http.post<User>(`${environment.apiUrl}/auth/login`, credentials).pipe(
      tap(user => {
        localStorage.setItem(this.storageKey, JSON.stringify(user));
        this.currentUserSubject.next(user);
      }));

    // Mock logic
    // const DEMO_EMAIL = 'demo@email.com';
    // const DEMO_PASSWORD = 'password';

    // if(credentials.email === DEMO_EMAIL
    //   && credentials.password === DEMO_PASSWORD) {
    //     const user: User = {
    //     id: 1,
    //     name: "Demo User",
    //     email: credentials.email,
    //     createdAt: new Date()
    // }

    //   return of(user).pipe(
    //     delay(800),
    //     tap(u => {
    //       localStorage.setItem(this.storageKey, JSON.stringify(u));
    //       this.currentUserSubject.next(u);
    //     })
    //   )
    // }

    // return throwError(() => ({
    //   type: 'INVALID_CREDENTIALS'
    // }));
    
   }

   register(credentials: RegisterRequest): Observable<User> {

      return this.http.post<User>(`${environment.apiUrl}/auth/register`, credentials).pipe(
        tap( user => {
          localStorage.setItem(this.storageKey, JSON.stringify(user));
          this.currentUserSubject.next(user);
        }));

    // const newUser: User = {
    //   id: 1,
    //   name: credentials.name,
    //   email: credentials.email,
    //   createdAt: new Date()
    // }

    // return of(newUser).pipe(
    //   delay(800),
    //   tap(res => {
    //     localStorage.setItem(this.storageKey, JSON.stringify(res));
    //     this.currentUserSubject.next(res);
    //   })
    // );
   }

   logout() {
    localStorage.removeItem(this.storageKey);
    this.currentUserSubject.next(null);
   }

   
}
