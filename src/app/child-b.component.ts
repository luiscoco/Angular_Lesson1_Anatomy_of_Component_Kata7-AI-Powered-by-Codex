import { Component } from '@angular/core';

@Component({
  selector: 'app-child-b',
  standalone: true,
  template: `
    <section class="card card-b">
      <h2>Child B</h2>
      <p>Standalone child component B rendered by the parent.</p>
    </section>
  `,
  styles: [
    `
      .card {
        border: 1px solid #e0d6c8;
        border-radius: 12px;
        padding: 1rem;
        background: #fff9f2;
      }

      .card-b h2 {
        color: #7c2d12;
        margin: 0 0 0.5rem;
      }
    `
  ]
})
export class ChildBComponent {}
