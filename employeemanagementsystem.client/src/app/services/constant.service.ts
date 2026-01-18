import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConstantService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  private getHeaders() {
    let headers = new HttpHeaders();
    headers = headers.append('Accept', 'application/json');
    return { headers };
  }

  departments() {
    return this.http.get<any>(this.apiUrl + "departments");
  }

  positions() {
    return this.http.get<any>(this.apiUrl + "positions");
  }
}
