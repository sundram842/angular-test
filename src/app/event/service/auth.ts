import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';

interface PayLoad{
  email:string,
  password:string
}

@Injectable({
  providedIn: 'root',
})
export class Auth {

  constructor(private http:HttpClient){}

  private url:string = environment.apiUrl

  private  AuthUrl = 'http://localhost:3000/api/auth';

  private eventUrl = 'http://localhost:3000/api/auth';

  login(payLoad:PayLoad){
    return this.http.post(`${this.url}auth`,payLoad)

  }

  getEvent(){
    return this.http.get(this.eventUrl)
  }

}
