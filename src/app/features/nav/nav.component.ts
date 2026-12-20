import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.sass']
})
export class NavComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  isMenuOpen : boolean = false
  onButtonOpen(){
    console.log('hello')
    this.isMenuOpen = !this.isMenuOpen
  }

}
