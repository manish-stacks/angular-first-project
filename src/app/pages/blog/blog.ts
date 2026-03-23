import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Blog {
  id: number;
  title: string;
  body: string;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog.html',
})
export class BlogComponent implements OnInit {
  blogs: Blog[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchBlogs();
  }

  fetchBlogs() {
    this.http
      .get<Blog[]>('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .subscribe({
        next: (data) => {
          this.blogs = data;
        },
        error: (err) => console.error('Error fetching blogs:', err),
      });
  }
}