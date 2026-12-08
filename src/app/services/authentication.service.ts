import { Platform } from '@ionic/angular';
import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage';
import { BehaviorSubject } from 'rxjs';

const TOKEN_KEY = 'auth-token';

@Injectable({
  providedIn: 'root'
})

export class AuthenticationService {
  authenticationState = new BehaviorSubject(false);
  constructor(
    private storage: Storage, private platform: Platform
  ) {
    this.platform.ready().then(() => {
      this.checkToken();
    });
  }

  checkToken() {
    return new Promise((resolve, reject) => {
      this.storage.get(TOKEN_KEY)
        .then(res => {
          this.authenticationState.next(!!res);
          resolve(res);
        })
        .catch(error => {
          reject(error);
        });
    });
  }

  // Demo only: there is no backend, so any non-empty credentials are accepted.
  // A real app sends them to a server over HTTPS and stores the token it returns.
  // The username and password themselves are never written to storage.
  login(username: string, password: string): Promise<void> {
    if (!username || !password) {
      return Promise.reject(new Error('Username and password are required'));
    }
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    const token = Array.from(bytes).map(b => ('0' + b.toString(16)).slice(-2)).join('');
    return this.storage.set(TOKEN_KEY, token).then(() => {
      this.authenticationState.next(true);
    });
  }

  logout() {
    return this.storage.remove(TOKEN_KEY).then(() => {
      this.authenticationState.next(false);
    });
  }
  
  isAuthenticated() {
    return new Promise((resolve, reject) => {
      this.checkToken()
        .then(res => {
          resolve(this.authenticationState.value);
        })
        .catch(error => {
          reject(error);
        });
    });
  }
}