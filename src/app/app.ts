import { Component, signal } from '@angular/core';
import { ChildAComponent } from './child-a.component';
import { ChildBComponent } from './child-b.component';

@Component({
  selector: 'app-root',
  // Broken state: remove ChildBComponent from imports to see NG8001.
  // Fixed state: keep both child components explicitly imported.
  imports: [ChildAComponent, ChildBComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('kata7');
}
