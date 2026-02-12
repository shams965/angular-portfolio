import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';


@Component({
  selector: 'app-auth',
  imports: [RouterOutlet, RouterLinkWithHref],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class Auth {
  isSidebarOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar() {
    this.isSidebarOpen = false;
  }

}
