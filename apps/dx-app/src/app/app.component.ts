import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NAV_ITEMS } from '../models/app.constants';

@Component({
  selector: 'app-root',
  standalone: true,
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, DatePipe],
})
export class AppComponent implements OnInit, AfterViewInit {
  title = 'DX Workspace';
  today = new Date();
  navItems = NAV_ITEMS;

  ngOnInit(): void {
    console.log('AppComponent initialized');
  }

  ngAfterViewInit(): void {
    console.log('AppComponent view initialized');
  }
}
