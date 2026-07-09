import { USC_CHAIRPERSON, USC_VICE_CHAIRPERSON } from '../data/uscRoster';

export type UserRole =
  | 'system-admin'
  | 'chairperson'
  | 'vice-chairperson'
  | 'councilor';

export interface RoleUser {
  name: string;
  initials: string;
  title: string;
  committee?: string;
}

export interface RoleConfig {
  id: UserRole;
  label: string;
  description: string;
  user: RoleUser;
  permissions: { allowed: string[]; denied: string[] };
}

export const ROLE_CONFIGS: Record<UserRole, RoleConfig> = {
  'system-admin': {
    id: 'system-admin',
    label: 'System Administrator',
    description: 'Technical maintenance, security, and system configuration',
    user: { name: 'Admin User', initials: 'AU', title: 'System Administrator' },
    permissions: {
      allowed: ['Manage Users', 'System Configuration', 'Security & Backups', 'Audit Logs', 'Role Assignment'],
      denied: ['Cannot approve legislative measures', 'Cannot endorse committee reports'],
    },
  },
  chairperson: {
    id: 'chairperson',
    label: 'Chairperson',
    description: 'Executive decision-making and council-wide oversight',
    user: { name: USC_CHAIRPERSON.name, initials: USC_CHAIRPERSON.initials, title: USC_CHAIRPERSON.title },
    permissions: {
      allowed: ['Full System Access', 'View All Committees', 'Approve Reports', 'View Analytics', 'Manage Users'],
      denied: [],
    },
  },
  'vice-chairperson': {
    id: 'vice-chairperson',
    label: 'Vice Chairperson',
    description: 'Operational supervision and committee coordination',
    user: { name: USC_VICE_CHAIRPERSON.name, initials: USC_VICE_CHAIRPERSON.initials, title: USC_VICE_CHAIRPERSON.title },
    permissions: {
      allowed: ['View All Committees', 'Monitor Activities', 'Endorse Reports', 'Coordinate Schedules', 'Council Analytics'],
      denied: ['Cannot modify legislative records', 'Cannot manage user accounts', 'Cannot alter system settings'],
    },
  },
  councilor: {
    id: 'councilor',
    label: 'Councilor',
    description: 'One account — committee-specific roles (Chair, Member, etc.) per assignment',
    user: { name: 'Hon. James Remegio', initials: 'JR', title: 'Councilor', committee: 'Multi-committee' },
    permissions: {
      allowed: ['Committee-specific permissions', 'Chair: assign & manage', 'Member: tasks & deliverables'],
      denied: ['Permissions are per-committee, not user-wide'],
    },
  },
};
