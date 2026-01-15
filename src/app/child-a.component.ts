import { Component } from '@angular/core';

@Component({
  selector: 'app-child-a',
  standalone: true,
  template: `
    <section class="card card-a">
      <h2>Child A</h2>
      <p>Standalone child component A rendered by the parent.</p>
    </section>
  `,
  styles: [
    `
      .card {
        border: 1px solid #ccd4e0;
        border-radius: 12px;
        padding: 1rem;
        background: #f8fbff;
      }

      .card-a h2 {
        color: #134e4a;
        margin: 0 0 0.5rem;
      }
    `
  ]
})
export class ChildAComponent {}
