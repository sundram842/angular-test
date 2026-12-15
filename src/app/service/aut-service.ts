import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AutService {

  isLoggedIn = false;

  role:string = 'admin';
  


}
