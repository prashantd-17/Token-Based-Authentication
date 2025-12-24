import { Component, OnInit } from '@angular/core';
import { AuthService } from '../Services/auth.service';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {

  email:string = 'john.doe@example.com'
  password : string = 'test123'

  constructor(private authService:AuthService){}

  ngOnInit(){
    // this.authService.login(this.email, this.password).subscribe({
    //   next : (res)=>{
    //     this.authService.storeToken(res.token);
    //     console.log('user logged in',res)
    //   }
    // })

  this.authService.login(this.email, this.password).pipe(
    tap((res:any)=>{
      this.authService.storeToken(res.token)
    }),

    switchMap(()=> this.authService.getData())
  ).subscribe({
    next : (profile)=>{
      console.log('profiledata', profile)
    },
    error : (err) => {
      console.log('error', err)
    }
  })
  }
}
