import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
    baseUrl = 'https://projectapi.gerasim.in/api';

    constructor(private http: HttpClient) {}

    getUsers() {
        return this.http.get(`${this.baseUrl}/BankLoan/GetAllUsers`);
    }

    registerCustomer(data: any) {
        return this.http.post(`${this.baseUrl}/BankLoan/RegisterCustomer`, data);
    }

    getBudgetData() {
        return this.http.get(`${this.baseUrl}/BudgetPlanner/GetDashboardData`);
    }

    addTransaction(data: any) {
        return this.http.post(`${this.baseUrl}/BudgetPlanner/AddNewTransaction`, data);
    }

    bookBus(data: any) {
        return this.http.post(`${this.baseUrl}/BusBooking/PostBusBooking`, data);
    }
}
