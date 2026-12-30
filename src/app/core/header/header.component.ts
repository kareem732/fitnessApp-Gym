import { NgTemplateOutlet } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideArrowUpRight } from '@lucide/angular';

@Component({
  selector: 'app-header',
imports: [NgTemplateOutlet, RouterLink, RouterLinkActive, LucideArrowUpRight],
  templateUrl: './header.component.html',
  host: { class: 'block' },
})
export class HeaderComponent {
  readonly menuOpen = signal(false);

  readonly links = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Classes', path: '/classes' },
    { label: 'Healthy', path: '/healthy' },
  ];

  toggleMenu(): void {
    this.menuOpen.update(open => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}