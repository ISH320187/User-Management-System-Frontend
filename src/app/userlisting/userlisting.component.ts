import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { AuthService } from '../service/auth.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { UpdatepopupComponent } from '../updatepopup/updatepopup.component';

@Component({
  selector: 'app-userlisting',
  templateUrl: './userlisting.component.html',
  styleUrls: ['./userlisting.component.css']
})
export class UserlistingComponent implements AfterViewInit {

  displayedColumns: string[] = ['username', 'name', 'email', 'status', 'role', 'action'];
  dataSource = new MatTableDataSource<any>();
  userlist: any;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private service: AuthService,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {
    this.Loaduser();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  Loaduser() {
    this.service.Getall().subscribe({
      next: (res: any) => {
        this.userlist = res;
        this.dataSource.data = this.userlist;
      },
      error: (err) => {
        console.error(err);
        this.toastr.error('Failed to load users');
      }
    });
  }

  
  updateuser(usercode: string) {
    const popup = this.dialog.open(UpdatepopupComponent, {
      width: '50%',
      data: { usercode: usercode }
    });

    popup.afterClosed().subscribe(() => {
      this.Loaduser(); 
    });
  }

  
  deleteUser(id: string) {
    if (confirm('Are you sure you want to delete this user?')) {

      this.service.deleteUser(id).subscribe({
        next: () => {
          this.toastr.success('User deleted successfully');
          this.Loaduser(); 
        },
        error: (err) => {
          console.error(err);

          
          if (err.status === 200) {
            this.toastr.success('User deleted successfully');
            this.Loaduser();
          } else {
            this.toastr.error('Failed to delete user');
          }
        }
      });

    }
  }

}