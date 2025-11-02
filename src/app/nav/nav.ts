import { Component, HostListener  } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { NgClass } from '@angular/common'; 



@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive,NgClass],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
 isScrolled = false;
  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 0;
  }
 @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    
    const keys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'];
    if (keys.includes(event.key)) {
     
      setTimeout(() => this.isScrolled = window.pageYOffset > 0, 0);
    }
  }



  }
