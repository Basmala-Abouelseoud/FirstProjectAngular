import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
items = [
    {
      title: 'Circus Tent',
      image: '/images/poert1.png',
    },
    {
      title: 'Log Cabin',
      image: '/images/port2.png',
    },
    {
      title: 'House',
      image: '/images/port3.png',
    },
    {
      title: 'Circus Tent',
      image: '/images/poert1.png',
    },
    {
      title: 'Log Cabin',
      image: '/images/port2.png',
    },
    {
      title: 'House',
      image: '/images/port3.png',
    }
  
  ];

  selectedItem: any = null;

  openModal(item: any) {
    this.selectedItem = item;
  }

  closeModal() {
    this.selectedItem = null;
  }

}
