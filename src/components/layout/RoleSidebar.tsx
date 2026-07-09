import {
  LayoutDashboard, Users, FolderKanban, Scale, CheckSquare, BarChart3,
  ListTodo, Calendar, CalendarDays, FileText, Bell, UserCheck, Menu, X, ChevronRight, Shield,
  Settings, Database, Server, UserCog, ClipboardCheck, Activity,
} from 'lucide-react';
import { useState } from 'react';
import { type UserRole, ROLE_CONFIGS } from '../../types/roles';
import { useCouncilorOptional } from '../../context/CouncilorContext';
import { getCouncilor } from '../../data/committees';

export type SystemAdminPageId =
  | 'admin-dashboard' | 'user-management' | 'system-config'
  | 'security-backups' | 'audit-logs' | 'admin-roles';

export type ChairpersonPageId =
  | 'executive-dashboard' | 'committee-management' | 'project-monitoring'
  | 'approvals' | 'analytics' | 'chair-calendar';

export type ViceChairPageId =
  | 'vc-overview' | 'committee-supervision' | 'vc-project-coordination'
  | 'vc-report-management' | 'vc-meeting-coordination' | 'vc-legislative-monitoring'
  | 'vc-notifications' | 'vc-analytics' | 'vc-calendar';

export type CouncilorPageId =
  | 'councilor-dashboard' | 'my-committees' | 'my-assignments'
  | 'councilor-calendar' | 'councilor-repository' | 'councilor-notifications'
  | 'councilor-profile';

export type RolePageId =
  | SystemAdminPageId | ChairpersonPageId | ViceChairPageId | CouncilorPageId;

interface NavItem { id: RolePageId; label: string; icon: typeof LayoutDashboard; }

const systemAdminNav: NavItem[] = [
  { id: 'admin-dashboard', label: 'System Dashboard', icon: Server },
  { id: 'user-management', label: 'User Management', icon: UserCog },
  { id: 'system-config', label: 'System Configuration', icon: Settings },
  { id: 'security-backups', label: 'Security & Backups', icon: Shield },
  { id: 'audit-logs', label: 'Audit Logs', icon: Activity },
  { id: 'admin-roles', label: 'Role Management', icon: Database },
];

const chairpersonNav: NavItem[] = [
  { id: 'executive-dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
  { id: 'committee-management', label: 'Committee Management', icon: Users },
  { id: 'chair-calendar', label: 'Council Calendar', icon: CalendarDays },
  { id: 'project-monitoring', label: 'Project Monitoring', icon: FolderKanban },
  { id: 'approvals', label: 'Approvals', icon: CheckSquare },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

const viceChairNav: NavItem[] = [
  { id: 'vc-overview', label: 'Executive Overview', icon: LayoutDashboard },
  { id: 'committee-supervision', label: 'Committee Supervision', icon: Users },
  { id: 'vc-calendar', label: 'Council Calendar', icon: CalendarDays },
  { id: 'vc-legislative-monitoring', label: 'Legislative Sessions', icon: Scale },
  { id: 'vc-project-coordination', label: 'Project Coordination', icon: FolderKanban },
  { id: 'vc-report-management', label: 'Report Management', icon: ClipboardCheck },
  { id: 'vc-meeting-coordination', label: 'Meeting Coordination', icon: Calendar },
  { id: 'vc-notifications', label: 'Notifications', icon: Bell },
  { id: 'vc-analytics', label: 'Analytics', icon: BarChart3 },
];

const councilorNav: NavItem[] = [
  { id: 'councilor-dashboard', label: 'My Dashboard', icon: LayoutDashboard },
  { id: 'my-committees', label: 'My Committees', icon: Users },
  { id: 'my-assignments', label: 'My Assignments', icon: ListTodo },
  { id: 'councilor-calendar', label: 'Calendar', icon: Calendar },
  { id: 'councilor-repository', label: 'Repository', icon: FileText },
  { id: 'councilor-notifications', label: 'Notifications', icon: Bell },
  { id: 'councilor-profile', label: 'Councilor Profile', icon: UserCheck },
];

const navByRole: Record<UserRole, NavItem[]> = {
  'system-admin': systemAdminNav,
  chairperson: chairpersonNav,
  'vice-chairperson': viceChairNav,
  councilor: councilorNav,
};

const defaultPageByRole: Record<UserRole, RolePageId> = {
  'system-admin': 'admin-dashboard',
  chairperson: 'executive-dashboard',
  'vice-chairperson': 'vc-overview',
  councilor: 'my-committees',
};

interface RoleSidebarProps {
  role: UserRole;
  activePage: RolePageId;
  onNavigate: (page: RolePageId) => void;
}

export function RoleSidebar({ role, activePage, onNavigate }: RoleSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const config = ROLE_CONFIGS[role];
  const navItems = navByRole[role];
  const councilorCtx = useCouncilorOptional();
  const councilor = role === 'councilor' && councilorCtx ? getCouncilor(councilorCtx.councilorId) : null;

  const displayUser = councilor
    ? { name: councilor.name, initials: councilor.name.split(' ').filter((w) => w.length > 1).map((w) => w[0]).join('').slice(-2), subtitle: `${councilor.memberships.length} committees` }
    : { name: config.user.name, initials: config.user.initials, subtitle: config.user.committee || config.user.title };

  return (
    <>
      <button onClick={() => setMobileOpen(true)} className="lg:hidden fixed top-[8.5rem] left-4 z-40 p-2 bg-navy-900 text-white rounded-lg shadow-lg" aria-label="Open menu">
        <Menu className="w-5 h-5" />
      </button>
      {mobileOpen && <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setMobileOpen(false)} />}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-navy-900 flex flex-col transform transition-transform lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 py-5 border-b border-navy-800">
          <div>
            <div className="text-gold-500 font-bold text-lg tracking-wide">USC-GOMS</div>
            <div className="text-navy-300 text-xs mt-0.5">{config.label}</div>
          </div>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden text-navy-300 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          <div className="px-3 mb-3"><div className="text-[10px] font-semibold text-navy-400 uppercase tracking-wider">{config.label} Portal</div></div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button key={item.id} onClick={() => { onNavigate(item.id); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-gold-500/15 text-gold-400 border border-gold-500/30' : 'text-navy-200 hover:bg-navy-800 hover:text-white'}`}>
                <Icon className="w-4 h-4 shrink-0" /><span className="truncate">{item.label}</span>
                {active && <ChevronRight className="w-3 h-3 ml-auto shrink-0" />}
              </button>
            );
          })}
          {councilor && (
            <div className="pt-4 mt-4 border-t border-navy-800 px-3">
              <div className="text-[10px] text-navy-400 uppercase tracking-wider mb-2">My Committee Roles</div>
              {councilor.memberships.map((m) => (
                <div key={m.committeeId} className="text-[10px] text-navy-300 mb-1 truncate">
                  <span className="text-gold-500/80">{m.role}:</span> {m.committee.replace(' Committee', '')}
                </div>
              ))}
            </div>
          )}
          <div className="pt-4 mt-4 border-t border-navy-800 px-3">
            <div className="flex items-center gap-1.5 text-[10px] text-navy-400 uppercase tracking-wider mb-2"><Shield className="w-3 h-3" />Permissions</div>
            <div className="space-y-1">
              {config.permissions.allowed.slice(0, 3).map((p) => (
                <div key={p} className="text-[10px] text-emerald-400/80 flex items-center gap-1"><span className="text-emerald-500">✔</span> {p}</div>
              ))}
            </div>
          </div>
        </nav>
        <div className="px-4 py-4 border-t border-navy-800">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 text-xs font-bold">{displayUser.initials}</div>
            <div className="min-w-0">
              <div className="text-white text-sm font-medium truncate">{displayUser.name}</div>
              <div className="text-navy-400 text-xs truncate">{displayUser.subtitle}</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export { defaultPageByRole, navByRole };
