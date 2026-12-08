import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthenticationService } from './../../services/authentication.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  private username: string;
  private password: string;
  constructor(
    private activatedRoute: ActivatedRoute,
    private authService: AuthenticationService,
    public router: Router
  ) { }

  ngOnInit() {
  }

  login() {
    this.authService.login(this.username, this.password)
      .then(() => {
        this.username = null;
        this.password = null;
        this.goHome();
      })
      .catch(error => console.warn(error.message));
  }

  goHome() {
    this.router.navigateByUrl('tabs/tab1');
  }
}