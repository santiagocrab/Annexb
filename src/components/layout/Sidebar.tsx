import {
  LayoutDashboard,
  FolderKanban,
  Users,
  FileText,
  CalendarDays,
  Scale,
  Bell,
  Image,
  Archive,
  Shield,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';

export type PageId =
  | 'dashboard'
  | 'projects'
  | 'committees'
  | 'documents'
  | 'meetings'
  | 'legislative'
  | 'calendar'
  | 'media'
  | 'turnover'
  | 'roles';

interface NavItem {
  id: PageId;
  label: string;
  icon: typeof LayoutDashboard;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projects', label: 'Project Tracker', icon: FolderKanban },
  { id: 'committees', label: 'Committee Workload', icon: Users },
  { id: 'documents', label: 'Document Repository', icon: FileText },
  { id: 'meetings', label: 'Meeting Management', icon: CalendarDays },
  { id: 'legislative', label: 'Legislative Tracker', icon: Scale },
  { id: 'calendar', label: 'Calendar & Notifications', icon: Bell },
  { id: 'media', label: 'Media Repository', icon: Image },
  { id: 'turnover', label: 'Turnover Archive', icon: Archive },
  { id: 'roles', label: 'User Roles', icon: Shield },
];

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = (
    <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = activePage === item.id;
        return (
          <button
            key={item.id}
            onClick={() => {
              onNavigate(item.id);
              setMobileOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              active
                ? 'bg-gold-500/15 text-gold-600 border border-gold-500/30'
                : 'text-navy-200 hover:bg-navy-800 hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{item.label}</span>
            {active && <ChevronRight className="w-3 h-3 ml-auto shrink-0" />}
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-[4.5rem] left-4 z-40 p-2 bg-navy-900 text-white rounded-lg shadow-lg"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setMobileOpen(false)} />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-navy-900 flex flex-col transform transition-transform lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-navy-800">
          <div>
            <div className="text-gold-500 font-bold text-lg tracking-wide">USC-GOMS</div>
            <div className="text-navy-300 text-xs mt-0.5">Governance Platform</div>
          </div>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden text-navy-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        {nav}
        <div className="px-4 py-4 border-t border-navy-800">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 text-xs font-bold">
              MS
            </div>
            <div className="min-w-0">
              <div className="text-white text-sm font-medium truncate">Hon. Rian Phillipe Jose Altavas</div>
              <div className="text-navy-400 text-xs">Chairperson</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export { navItems };
