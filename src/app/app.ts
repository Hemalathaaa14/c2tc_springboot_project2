import { Component, signal, ViewEncapsulation } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AdminService } from './admin'; // ✅ Import your new AdminService
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  encapsulation: ViewEncapsulation.None
})
export class App {
  protected readonly title = signal('Admin Service');

  // ✅ List of all admins
  adminDetails: any[] = [];

  // ✅ Object for register/update
  adminToUpdate = {
    id: null as any,
    name: '',
    email: '',
    password: ''
  };

  constructor(private adminService: AdminService) {
    this.getAdminDetails();
  }

  // ✅ Register a new admin
  register(registerForm: NgForm) {
    this.adminService.createAdmin(registerForm.value).subscribe(
      (resp) => {
        console.log('Admin registered:', resp);
        registerForm.reset();
        this.getAdminDetails();
      },
      (err) => console.error('Error registering admin:', err)
    );
  }

  // ✅ Get all admins
  getAdminDetails() {
    this.adminService.getAllAdmins().subscribe(
      (resp: any) => {
        this.adminDetails = resp;
      },
      (err) => console.error('Error fetching admins:', err)
    );
  }

  // ✅ Delete an admin
  deleteAdmin(admin: any) {
    this.adminService.deleteAdmin(admin.id).subscribe(
      () => this.getAdminDetails(),
      (err) => console.error('Error deleting admin:', err)
    );
  }

  // ✅ Prepare admin for update
  edit(admin: any) {
    this.adminToUpdate = { ...admin };
  }

  // ✅ Update admin details
  updateAdmin() {
    this.adminService.updateAdmin(this.adminToUpdate.id, this.adminToUpdate).subscribe(
      () => this.getAdminDetails(),
      (err) => console.error('Error updating admin:', err)
    );
  }
}

