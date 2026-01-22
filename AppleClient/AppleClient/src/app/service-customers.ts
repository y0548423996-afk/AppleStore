import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { CustomerClass } from './Moduls/CustomerClass/customer-class';
import { ProductAndCustomer } from './order-complete/order-complete';



@Injectable({
  providedIn: 'root',
})
export class ServiceCustomers {


  private readonly API_BASE_URL = 'https://localhost:7226/api';


  constructor(private http: HttpClient) {


  }


  AddCustomer(customer: CustomerClass ): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post(`${this.API_BASE_URL}/Customer`, customer, { headers });
  }


 CheckIfExist(customer: CustomerClass): Observable<CustomerClass | null> {
  const url = `${this.API_BASE_URL}/Customer/CheckIfExist`;
  console.log('🔍 URL שנשלח:', url);
  console.log('📦 Customer:', customer);
  return this.http.post<CustomerClass | null>(url, customer);
}


 
  AddPurchase(data: ProductAndCustomer): Observable<any> {
    return this.http.post(`${this.API_BASE_URL}/Purchase/add`, data);
  }
}



