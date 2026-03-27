import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../service/auth.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-updatepopup',
  templateUrl: './updatepopup.component.html',
  styleUrls: ['./updatepopup.component.css']
})
export class UpdatepopupComponent implements OnInit {

  rolelist: string[] = []; 
  editdata: any;

  constructor(
    private builder: FormBuilder,
    private service: AuthService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastr: ToastrService,
    private dialog: MatDialogRef<UpdatepopupComponent>
  ) { }

  registerform = this.builder.group({
    id: [ ''],
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    gender: ['male'],
    role: ['', Validators.required],
    isactive: [true]
  });

  ngOnInit(): void {
   
    this.service.getuserrole().subscribe(res => {
     
      this.rolelist = (res as any[]).map(r => r.name); 
    });

    
    if (this.data.usercode) {
      this.service.GetUserbyCode(this.data.usercode).subscribe(res => {
        this.editdata = res;

       
        this.registerform.patchValue({
          id: this.editdata.id,
          name: this.editdata.name,
          email: this.editdata.email,
          password: this.editdata.password,
          gender: this.editdata.gender,
          role: this.editdata.role, 
          isactive: this.editdata.isActive ?? false
        });
      });
    }
  }


  UpdateUser() {
    if (this.registerform.valid) {
      const formValue = { ...this.registerform.value };

      this.service.updateuser(this.editdata.id, formValue).subscribe({
        next: res => {
          this.toastr.success('User updated successfully');
          this.dialog.close(true); 
        },
        error: err => {
          this.toastr.error('Failed to update user');
          console.error(err);
        }
      });
    } else {
      this.toastr.warning('Please fill all required fields');
    }
  }



}