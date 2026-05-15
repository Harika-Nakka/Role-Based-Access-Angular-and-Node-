import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-table.html'
})
export class UserTable {

  @Input() users: any[] = [];
  @Input() showActions = false;
  @Input() showRole = false;

  @Output() changeRole = new EventEmitter<any>();
  @Output() deleteUser = new EventEmitter<any>();
}
