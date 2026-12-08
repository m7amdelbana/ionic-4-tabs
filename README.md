# Ionic 4 Tabs

A mobile app starter built with Ionic 4 and Angular: tab navigation, a side menu, a content feed and guarded routes.

![Ionic](https://img.shields.io/badge/Ionic-4-3880FF) ![Angular](https://img.shields.io/badge/Angular-8.1-DD0031) ![Cordova](https://img.shields.io/badge/Cordova-Android%20%7C%20iOS-35434F)

## Features

- Three tabs with lazy-loaded pages
- Article feed with headers and sub-headers
- Login and register pages
- `AuthGuard` protecting tabs 2 and 3 and the settings page
- Session kept in Ionic Storage

## Getting started

```bash
git clone https://github.com/m7amdelbana/ionic-4-tabs.git
cd ionic-4-tabs
npm ci --legacy-peer-deps
npm start
```

Open <http://localhost:4200>. On Node.js 17 or later, run `export NODE_OPTIONS=--openssl-legacy-provider` first.

To run on a device, install the Ionic and Cordova CLIs, then:

```bash
ionic cordova run android   # or: ios
```

## How authentication works

`AuthenticationService` stores a session token and publishes the sign-in state. `AuthGuard` checks it before a protected page opens, and sends signed-out users to the login page.

**This is a demo.** There is no backend, so any non-empty username and password are accepted, and the stored token is random. In a real app, send the credentials to your server over HTTPS and store the token it returns.

## Project structure

```text
src/app/auth/       Login and register pages
src/app/services/   AuthenticationService and AuthGuard
src/app/tabs/       Tab bar and child routes
src/app/tab1..3/    Tab pages (tab 1 is the article feed)
src/app/settings/   Protected settings page
```

## Security note

Ionic 4 and Angular 8 are no longer supported and have known vulnerabilities in their dependencies. Use this project to learn from, and start new apps on current versions.

> Written in 2019 as a learning sample. Some APIs and dependencies have newer versions today.

## Author

**Mohamed Elbana** · [GitHub](https://github.com/m7amdelbana) · [LinkedIn](https://www.linkedin.com/in/mohamed-elbana-a5a214ab)

Questions and suggestions are welcome: please open an issue.
