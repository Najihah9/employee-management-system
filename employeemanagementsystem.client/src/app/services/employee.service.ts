import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  private getHeaders() {
    let headers = new HttpHeaders();
    headers = headers.append('Accept', 'application/json');
    return { headers };
  }


  list() {
    return this.http.get<any>(this.apiUrl + "employee");
  }

  get(id) {
    return this.http.get<any>(this.apiUrl + "employee/" + id);
  }

  create(data) {
    const formData: any = new FormData();
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        formData.append(key, data[key]);
      }
    }
    return this.http.post<any>(this.apiUrl + "employee/", data, this.getHeaders());
  }

  update(id, data) {
    const formData: any = new FormData();
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        formData.append(key, data[key]);
      }
    }

    return this.http.put<any>(this.apiUrl + "employee/" + id, data, this.getHeaders());
  }

  delete(id: number) {
    return this.http.delete<any>(this.apiUrl + "employee/" + id);
  }

}
