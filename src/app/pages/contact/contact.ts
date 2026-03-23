import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import axios from 'axios';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Contact - KDecor');
    this.meta.updateTag({
      name: 'description',
      content: 'Contact KDecor for bookings and inquiries'
    });
  }


  formData = {
    name: '',
    email: '',
    message: ''
  };

  async submitForm() {
    try {
      const res = await axios.post('http://localhost:3000/contact', this.formData);
      console.log(res.data);
      alert('Message sent ✅');
    } catch (err) {
      console.error(err);
      alert('Error sending message ❌');
    }
  }
}
