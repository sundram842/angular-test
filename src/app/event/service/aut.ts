import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

interface PayLoad{
  email:string,
  password:string
}

@Injectable({
  providedIn: 'root',
})
export class Aut {

  constructor(private http: HttpClient) { }

  login(payLoad:PayLoad):Observable<any> {

    return this.http.post('http://localhost:3000/api/auth',payLoad)

  }

  getEventList(){
    let headers = new HttpHeaders();
    const AccessToken = localStorage.getItem('accessToken')
    headers = headers.set('Authorization', `Bearer ${AccessToken}`)
    return this.http.get('http://localhost:3000/api/events',{headers: headers})
  }


}
