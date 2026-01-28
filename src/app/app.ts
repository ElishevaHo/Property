import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Home} from './home/home'
import {FilterBar } from '../app/filter-bar/filter-bar'


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Home,FilterBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ApartmentBrokerage');
}
