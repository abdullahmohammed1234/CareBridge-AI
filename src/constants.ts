export interface NavItem {
  name: string;
  path: string;
  icon: string;
}

export const navigation: NavItem[] = [
  { name: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
  { name: 'Symptom Checker', path: '/symptoms', icon: 'Stethoscope' },
  { name: 'Clinics', path: '/clinics', icon: 'MapPin' },
  { name: 'Medications', path: '/medications', icon: 'Pill' },
  { name: 'Education', path: '/education', icon: 'BookOpen' },
  { name: 'Emergency', path: '/emergency', icon: 'Sirens' },
];
