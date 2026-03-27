import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  // Base URL of .NET Core Web API
  apiurl = 'https://localhost:7002/api/Users';
  roleurl = 'https://localhost:7002/api/Roles'; 
  customerurl = 'https://localhost:7002/api/customer'; 
  accessurl = 'https://localhost:7002/api/access'; // role-access endpoint

  RegisterUser(inputdata: any) {
    return this.http.post(this.apiurl, inputdata);
  }

  GetUserbyCode(id: any) {
    return this.http.get(`${this.apiurl}/${id}`);
  }

  Getall() {
    return this.http.get(this.apiurl);
  }

  updateuser(id: any, inputdata: any) {
    return this.http.put(`${this.apiurl}/${id}`, inputdata);
  }

  getuserrole() {
    return this.http.get(this.roleurl);
  }

  isloggedin() {
    return sessionStorage.getItem('username') != null;
  }


 login(data: any) {
  return this.http.post(this.apiurl + '/login', data);
}



  getrole() {
    return sessionStorage.getItem('role') != null ? sessionStorage.getItem('role')?.toString() : '';
  }

  GetAllCustomer() {
    return this.http.get(this.customerurl);
  }

  Getaccessbyrole(role: any, menu: any) {
    return this.http.get(`${this.accessurl}?role=${role}&menu=${menu}`);
  }

  deleteUser(id: string) {
  return this.http.delete(this.apiurl + '/' + id, { responseType: 'text' });
}

}



