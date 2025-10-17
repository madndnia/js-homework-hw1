import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './pokemon-list.component.html',
  styleUrls: ['./pokemon-list.component.css']
})
export class PokemonListComponent {
  posts: any[] = [];
  isLoaded = false;

  constructor(private http: HttpClient) {}

  loadPosts() {
    // Новый API: https://jsonplaceholder.typicode.com/posts
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts?_limit=10')
      .subscribe(response => {
        this.posts = response;
        this.isLoaded = true;
      });
  }
}