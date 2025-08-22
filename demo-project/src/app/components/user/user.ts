import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-user',
  imports: [
    MatTableModule,
    MatToolbarModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    CommonModule,
    FormsModule
  ],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export class User implements OnInit {
  displayedColumns: string[] = ['Họ', 'Tên', 'Số điện thoại', 'Email', 'ZipCode', 'Chức năng'];

  http = inject(HttpClient);
  userList: any[] = [];
  user: any = {
    "id": "",
    "firstName": "",
    "lastName": "",
    "phoneNumber": "",
    "email": "",
    "zipCode": "",
  };

  isUpdate: boolean = false;

  ngOnInit(): void {
    this.getUsers();
  }

  getRecord(userSelected: any) {
    this.user = {
      "id": userSelected.id,
      "firstName": userSelected.firstName,
      "lastName": userSelected.lastName,
      "phoneNumber": userSelected.phoneNumber,
      "email": userSelected.email,
      "zipCode": userSelected.zipCode,
    }
    this.isUpdate = true;
  }

  deleteRecord(user: any) {
    this.http.delete("https://localhost:44330/api/User/DeleteUser/" + user.id).subscribe({
      next: (res) => {
        alert("User deleted successfully!");
      }, error: (error) => {
        alert("Error: " + error);
      }
    })
  }
  
  isValidEmail(email: string | undefined): boolean {
    if (!email) return false;
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  }

  resetText() {
    this.user = {
      "id": "",
      "firstName": "",
      "lastName": "",
      "phoneNumber": "",
      "email": "",
      "zipCode": "",
    };
    this.isUpdate = false;
  }

  saveData() {
    if (this.isUpdate) {
      let payloadUpdate = {
        "id": this.user.id,
        "firstName": this.user.firstName,
        "lastName": this.user.lastName,
        "phoneNumber": this.user.phoneNumber,
        "email": this.user.email,
        "zipCode": this.user.zipCode,
      }
      this.http.put("https://localhost:44330/api/User/UpdateUser/" + payloadUpdate.id, payloadUpdate).subscribe({
        next: (res) => {
          alert("User created successfully!");
        }, error: (error) => {
          alert("Error: " + error);
        }
      })
    } else {
      let payloadAddnew = {
        "firstName": this.user.firstName,
        "lastName": this.user.lastName,
        "phoneNumber": this.user.phoneNumber,
        "email": this.user.email,
        "zipCode": this.user.zipCode,
      }
      this.http.post("https://localhost:44330/api/User/AddUser", payloadAddnew).subscribe({
        next: (res) => {
          alert("User created successfully!");
        }, error: (error) => {
          alert("Error: " + error);
        }
      })
    }
  }

  getUsers() {
    this.http.get("https://localhost:44330/api/User/GetAll").subscribe((res: any) => {
      this.userList = res;
    })
  }
}
