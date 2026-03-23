import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';


interface Blog {
  id: number;
  title: string;
  body: string;
}
@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog-detail.html',
})
export class BlogDetailComponent implements OnInit {
  blog: Blog | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private http: HttpClient) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) this.fetchBlog(id);
    });
  }

  fetchBlog(id: string) {
    this.loading = true;
    this.http.get<Blog>(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .subscribe({
        next: (data) => this.blog = data,
        error: (err) => console.error(err),
        complete: () => this.loading = false
      });
  }
}