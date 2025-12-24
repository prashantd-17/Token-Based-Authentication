import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

    private API = 'http://localhost:3000';

  constructor(private http:HttpClient) { }

  login(email:string, password:string){
    const url = this.API + '/login'
    return this.http.post<any>(url, {email, password})
  }

  register(body:any){
    const url = this.API + '/register';
    return this.http.post<any>(url,body);
  }

  getData(){
    const url = this.API + '/profile'
    return this.http.get(url);
  }

  storeToken(token:string){
    localStorage.setItem('token', token);
  }

  getToken(){
    return localStorage.getItem('token');
  }

  logout(){
    localStorage.removeItem('token')
  }

  isLoggedIn(){
    return !!this.getToken();
  }

}
