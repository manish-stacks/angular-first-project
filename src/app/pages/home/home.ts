import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Home - KDecor');

    this.meta.updateTag({
      name: 'description',
      content: 'Welcome to KDecor - Best decoration services for all events'
    });
  }
}
