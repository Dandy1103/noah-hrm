import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HrmAccess } from './core/hrm-access';
import { HrmDirectory } from './core/hrm-directory';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  host: { class: 'u-block' },
})
export class AppComponent {
  private readonly access = inject(HrmAccess);
  private readonly directory = inject(HrmDirectory);

  constructor() {
    this.access.start(() => {
      if (!this.access.canManage()) return;
      this.directory.loadDepartments();
      this.directory.loadPeople();
    });
  }
}
