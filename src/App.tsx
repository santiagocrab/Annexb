import { useState } from 'react';
import { Header, Footer } from './components/layout/Header';
import { RoleSidebar, defaultPageByRole, type RolePageId } from './components/layout/RoleSidebar';
import { type UserRole, ROLE_CONFIGS } from './types/roles';
import { CouncilorProvider } from './context/CouncilorContext';
import { DEMO_COUNCILOR_ID } from './data/committees';
import {
  AdminDashboard, UserManagement, SystemConfig, SecurityBackups, AuditLogs, AdminRoles,
} from './pages/roles/system-admin';
import {
  ExecutiveDashboard, CommitteeManagement, ProjectMonitoring,
  LegislativeMonitoring, ApprovalsPage, AnalyticsPage, ChairpersonCalendarPage,
} from './pages/roles/chairperson';
import {
  VCOverview, CommitteeSupervision, VCProjectCoordination, VCReportManagement,
  VCMeetingCoordination, VCNotifications, VCAnalytics, ViceChairCalendarPage,
} from './pages/roles/vice-chairperson';
import {
  CouncilorDashboard, MyCommitteesPage, MyAssignmentsPage, CouncilorCalendarPage,
  CouncilorRepositoryPage, CouncilorNotificationsPage, CouncilorProfilePage,
} from './pages/roles/councilor';

const rolePages: Record<UserRole, Record<string, React.ComponentType>> = {
  'system-admin': {
    'admin-dashboard': AdminDashboard,
    'user-management': UserManagement,
    'system-config': SystemConfig,
    'security-backups': SecurityBackups,
    'audit-logs': AuditLogs,
    'admin-roles': AdminRoles,
  },
  chairperson: {
    'executive-dashboard': ExecutiveDashboard,
    'committee-management': CommitteeManagement,
    'chair-calendar': ChairpersonCalendarPage,
    'project-monitoring': ProjectMonitoring,
    'approvals': ApprovalsPage,
    'analytics': AnalyticsPage,
  },
  'vice-chairperson': {
    'vc-overview': VCOverview,
    'committee-supervision': CommitteeSupervision,
    'vc-calendar': ViceChairCalendarPage,
    'vc-legislative-monitoring': LegislativeMonitoring,
    'vc-project-coordination': VCProjectCoordination,
    'vc-report-management': VCReportManagement,
    'vc-meeting-coordination': VCMeetingCoordination,
    'vc-notifications': VCNotifications,
    'vc-analytics': VCAnalytics,
  },
  councilor: {
    'councilor-dashboard': CouncilorDashboard,
    'my-committees': MyCommitteesPage,
    'my-assignments': MyAssignmentsPage,
    'councilor-calendar': CouncilorCalendarPage,
    'councilor-repository': CouncilorRepositoryPage,
    'councilor-notifications': CouncilorNotificationsPage,
    'councilor-profile': CouncilorProfilePage,
  },
};

function App() {
  const [role, setRole] = useState<UserRole>('councilor');
  const [activePage, setActivePage] = useState<RolePageId>(defaultPageByRole.councilor);
  const [councilorId, setCouncilorId] = useState(DEMO_COUNCILOR_ID);

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    setActivePage(defaultPageByRole[newRole]);
  };

  const pages = rolePages[role];
  const Page = pages[activePage] || pages[defaultPageByRole[role]];
  const config = ROLE_CONFIGS[role];

  return (
    <CouncilorProvider councilorId={councilorId} setCouncilorId={setCouncilorId}>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header activeRole={role} onRoleChange={handleRoleChange} />
        <div className="flex flex-1">
          <RoleSidebar role={role} activePage={activePage} onNavigate={setActivePage} />
          <main className="flex-1 flex flex-col min-w-0">
            <div className="flex-1 p-4 sm:p-6 lg:p-8 pt-20 lg:pt-8 overflow-auto">
              <div className="mb-4 flex items-center gap-2">
                <span className="text-xs font-semibold text-navy-600 uppercase tracking-wider">{config.label} View</span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-500">{config.description}</span>
              </div>
              <Page />
            </div>
            <Footer />
          </main>
        </div>
      </div>
    </CouncilorProvider>
  );
}

export default App;
