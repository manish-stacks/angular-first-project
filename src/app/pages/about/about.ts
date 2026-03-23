import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('About Us - KDecor');

    this.meta.updateTag({
      name: 'description',
      content: 'Learn more about KDecor and our decoration services'
    });
  }
}
