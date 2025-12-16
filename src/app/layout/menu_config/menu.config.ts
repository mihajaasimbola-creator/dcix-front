export interface MenuItem {
  title: string;
  route: string;
  icon: string;
  roles: string[];
}

export const MENU_CONFIG: MenuItem[] = [
  {
    title: 'Dashboard',
    route: '/dashboard',
    icon: 'fa-solid fa-chart-line',
    roles: ['ADMIN', 'USER'],
  },
  {
    title: 'Utilisateurs',
    route: '/users',
    icon: 'fa-solid fa-users',
    roles: ['ADMIN'],
  },
];
