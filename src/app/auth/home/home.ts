import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from "@angular/router";
import { About } from '../about/about';
import { Location } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  constructor(private location: Location) { }
  goBack(){
    this.location.back()
  }

}
