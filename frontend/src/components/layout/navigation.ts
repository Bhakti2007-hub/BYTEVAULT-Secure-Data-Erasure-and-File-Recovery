import {
  LayoutDashboard,
  FileSearch,
  Binary,
  HardDriveDownload,
  FolderTree,
  ShieldX,
  LockKeyhole,
  FileSpreadsheet,
  BookOpenText,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  code: string;
  icon: LucideIcon;
  phase: number;
  group: 'workstation' | 'records' | 'reference';
}

export const NAV_ITEMS: NavItem[] = [
  {
    to: '/',
    label: 'Overview',
    code: 'SYS',
    icon: LayoutDashboard,
    phase: 1,
    group: 'workstation',
  },
  {
    to: '/inspection',
    label: 'Storage Inspection',
    code: 'MOD-A',
    icon: FileSearch,
    phase: 2,
    group: 'workstation',
  },
  {
    to: '/binary',
    label: 'Binary Laboratory',
    code: 'MOD-B',
    icon: Binary,
    phase: 2,
    group: 'workstation',
  },
  {
    to: '/recovery',
    label: 'Recovery Workbench',
    code: 'MOD-C',
    icon: HardDriveDownload,
    phase: 3,
    group: 'workstation',
  },
  {
    to: '/filesystem',
    label: 'File-System Explorer',
    code: 'MOD-D',
    icon: FolderTree,
    phase: 4,
    group: 'workstation',
  },
  {
    to: '/erasure',
    label: 'Secure Erasure',
    code: 'MOD-E',
    icon: ShieldX,
    phase: 5,
    group: 'workstation',
  },
  {
    to: '/evidence',
    label: 'Evidence Vault',
    code: 'MOD-F',
    icon: LockKeyhole,
    phase: 6,
    group: 'records',
  },
  {
    to: '/reports',
    label: 'Technical Reports',
    code: 'MOD-H',
    icon: FileSpreadsheet,
    phase: 7,
    group: 'records',
  },
  {
    to: '/documentation',
    label: 'Documentation',
    code: 'DOC',
    icon: BookOpenText,
    phase: 1,
    group: 'reference',
  },
];

export const NAV_GROUPS: Array<{ id: NavItem['group']; label: string }> = [
  { id: 'workstation', label: 'Computing Modules' },
  { id: 'records', label: 'Integrity & Output' },
  { id: 'reference', label: 'Specification' },
];
