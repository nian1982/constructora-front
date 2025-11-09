import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Input() isOpen = false;
  @Input() currentRoute = '';
  @Output() menuToggle = new EventEmitter<void>();
  @Output() menuClose = new EventEmitter<void>();

  menuItems: MenuItem[] = [
    {
      id: 'materiales',
      label: 'Materiales',
      icon: 'package',
      route: '/materiales'
    },
    {
      id: 'construcciones',
      label: 'Construcciones',
      icon: 'building',
      route: '/construcciones'
    },
    {
      id: 'tipo-construccion',
      label: 'Tipo Construcciones',
      icon: 'layout',
      route: '/tipo-construccion'
    },
    {
      id: 'solicitudes',
      label: 'Solicitudes',
      icon: 'file-text',
      route: '/solicitudes'
    }
  ];

  constructor(private router: Router) {}

  navigateTo(route: string) {
    this.router.navigate([route]);
    this.menuClose.emit();
  }

  isActive(route: string): boolean {
    return this.currentRoute === route;
  }

  getIconSvg(iconName: string): string {
    const icons: { [key: string]: string } = {
      'package': '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27,6.96 12,12.01 20.73,6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>',
      'building': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18z"></path><path d="M6 12H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path><path d="M10 10h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"></path><path d="M14 8V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4"></path>',
      'layout': '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>',
      'file-text': '<path d="M14,2 L6,2 C4.9,2 4,2.9 4,4 L4,20 C4,21.1 4.9,22 6,22 L18,22 C19.1,22 20,21.1 20,20 L20,8 L14,2 Z"></path><polyline points="14,2 14,8 20,8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10,9 9,9 8,9"></polyline>'
    };
    return icons[iconName] || icons['file-text'];
  }
}