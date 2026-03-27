import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { AuthService } from '../service/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private service: AuthService, private router: Router,private tostr:ToastrService) { }
 
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
  const loggedIn = this.service.isloggedin();
  const role = sessionStorage.getItem('userrole');
  const expectedRole = route.data['role']; // 'admin' or 'user'

  if (!loggedIn) {
    this.router.navigate(['login']);
    return false;
  }

  if (expectedRole && role !== expectedRole) {
    this.tostr.warning("You don't have access.");
    this.router.navigate(['']);
    return false;
  }

  return true;
}

  
}
