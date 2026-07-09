import {
  Server, Users, Settings, Shield, Activity, Database, HardDrive,
  Lock, RefreshCw, AlertCircle, CheckCircle2, UserPlus,
} from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { StatCard } from '../../../components/ui/StatCard';
import { PageHeader } from '../../../components/ui/PageHeader';
import { ROLE_CONFIGS } from '../../../types/roles';

export function AdminDashboard() {
  return (
    <div>
      <PageHeader title="System Dashboard" description="USC-GOMS technical operations, health monitoring, and administration." />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active Users" value={35} icon={Users} color="bg-blue-50 text-blue-700" />
        <StatCard label="System Uptime" value="99.8%" icon={Server} color="bg-emerald-50 text-emerald-700" />
        <StatCard label="Last Backup" value="2h ago" icon={HardDrive} color="bg-purple-50 text-purple-700" />
        <StatCard label="Security Alerts" value={0} icon={Shield} color="bg-navy-50 text-navy-700" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="System Health">
          {[
            { label: 'Application Server', status: 'Operational', icon: Server },
            { label: 'Database (Pilot)', status: 'Operational', icon: Database },
            { label: 'File Storage', status: 'Operational', icon: HardDrive },
            { label: 'Authentication', status: 'Operational', icon: Lock },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
              <s.icon className="w-5 h-5 text-navy-600" />
              <span className="flex-1 text-sm text-navy-900">{s.label}</span>
              <Badge variant="Active">{s.status}</Badge>
            </div>
          ))}
        </Card>
        <Card title="Recent System Activity">
          {[
            { action: 'Automated backup completed', time: '2 hours ago' },
            { action: 'User role updated: Hon. James Remegio', time: '5 hours ago' },
            { action: 'Security scan passed', time: 'Yesterday' },
            { action: 'GOMS pilot module deployed', time: 'Jul 8, 2026' },
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-2 py-2 border-b border-gray-50 last:border-0 text-sm">
              <Activity className="w-4 h-4 text-gray-400" />
              <span className="flex-1 text-navy-900">{a.action}</span>
              <span className="text-xs text-gray-400">{a.time}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

export function UserManagement() {
  const users = [
    { name: 'Hon. Rian Phillipe Jose Altavas', role: 'Chairperson', committees: '—', status: 'Active' },
    { name: 'Hon. James Remegio', role: 'Councilor', committees: 'Info (Chair), Media, Rules, External', status: 'Active' },
    { name: 'Hon. Kim Ashley Galfo', role: 'Councilor', committees: 'Media (Chair), Info, Academic Affairs', status: 'Active' },
    { name: 'Hon. Shalene Margaret Joy Cachuela', role: 'Vice Chairperson', committees: '—', status: 'Active' },
    { name: 'Admin User', role: 'System Administrator', committees: '—', status: 'Active' },
  ];
  return (
    <div>
      <PageHeader title="User Management" description="One account per councilor — committee roles assigned per committee." action={
        <button className="flex items-center gap-2 px-4 py-2 bg-navy-800 text-white text-sm font-medium rounded-lg"><UserPlus className="w-4 h-4" />Add User</button>
      } />
      <Card>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Name</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">System Role</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Committee Assignments</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.name} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 px-2 font-medium text-navy-900">{u.name}</td>
                  <td className="py-3 px-2"><Badge>{u.role}</Badge></td>
                  <td className="py-3 px-2 text-gray-600 text-xs">{u.committees}</td>
                  <td className="py-3 px-2"><Badge variant="Active">{u.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function SystemConfig() {
  const settings = [
    { name: 'Session Timeout', value: '30 minutes', category: 'Security' },
    { name: 'File Upload Limit', value: '25 MB', category: 'Storage' },
    { name: 'Email Notifications', value: 'Enabled', category: 'Notifications' },
    { name: 'Google Calendar Sync', value: 'Enabled', category: 'Integrations' },
    { name: 'Pilot Mode', value: 'Active', category: 'System' },
    { name: 'Committee Count', value: '20', category: 'Governance' },
  ];
  return (
    <div>
      <PageHeader title="System Configuration" description="Configure USC-GOMS settings and integrations." />
      <Card>
        <div className="space-y-3">
          {settings.map((s) => (
            <div key={s.name} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
              <div>
                <p className="text-sm font-medium text-navy-900">{s.name}</p>
                <p className="text-xs text-gray-500">{s.category}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">{s.value}</span>
                <button className="p-1.5 text-gray-400 hover:text-navy-700"><Settings className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function SecurityBackups() {
  return (
    <div>
      <PageHeader title="Security & Backups" description="System security posture and backup management." />
      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Security Status">
          <div className="space-y-3">
            {[
              { item: 'SSL/TLS Encryption', ok: true },
              { item: 'Role-Based Access Control', ok: true },
              { item: 'Audit Logging', ok: true },
              { item: 'Two-Factor Authentication', ok: false },
            ].map((s) => (
              <div key={s.item} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                {s.ok ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertCircle className="w-4 h-4 text-amber-500" />}
                <span className="text-sm text-navy-900">{s.item}</span>
                <Badge variant={s.ok ? 'Active' : 'Pending'}>{s.ok ? 'Enabled' : 'Planned'}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Backup History">
          {[
            { date: 'Jul 9, 2026 — 12:00 PM', size: '2.4 GB', status: 'Success' },
            { date: 'Jul 8, 2026 — 12:00 PM', size: '2.3 GB', status: 'Success' },
            { date: 'Jul 7, 2026 — 12:00 PM', size: '2.3 GB', status: 'Success' },
          ].map((b) => (
            <div key={b.date} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
              <HardDrive className="w-4 h-4 text-navy-600" />
              <div className="flex-1">
                <p className="text-sm text-navy-900">{b.date}</p>
                <p className="text-xs text-gray-500">{b.size}</p>
              </div>
              <Badge variant="Completed">{b.status}</Badge>
              <button className="text-xs text-navy-700 hover:underline flex items-center gap-1"><RefreshCw className="w-3 h-3" />Restore</button>
            </div>
          ))}
          <button className="mt-4 w-full py-2 bg-navy-800 text-white text-sm font-medium rounded-lg">Run Manual Backup</button>
        </Card>
      </div>
    </div>
  );
}

export function AuditLogs() {
  const logs = [
    { user: 'Hon. Rian Phillipe Jose Altavas', action: 'Approved committee report', module: 'Approvals', time: 'Jul 9, 2026 2:15 PM' },
    { user: 'Hon. James Remegio', action: 'Assigned task to Hon. James Remegio', module: 'Committee Mgmt', time: 'Jul 9, 2026 11:30 AM' },
    { user: 'Admin User', action: 'Updated system configuration', module: 'System Config', time: 'Jul 8, 2026 4:00 PM' },
    { user: 'Hon. James Remegio', action: 'Uploaded deliverable', module: 'Tasks', time: 'Jul 8, 2026 10:20 AM' },
    { user: 'Hon. Shalene Margaret Joy Cachuela', action: 'Endorsed report to Chairperson', module: 'Reports', time: 'Jul 7, 2026 3:45 PM' },
  ];
  return (
    <div>
      <PageHeader title="Audit Logs" description="System activity and user action history." />
      <Card>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-navy-800">User</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Action</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Module</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((l, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-3 px-2 font-medium text-navy-900">{l.user}</td>
                  <td className="py-3 px-2 text-gray-600">{l.action}</td>
                  <td className="py-3 px-2"><Badge>{l.module}</Badge></td>
                  <td className="py-3 px-2 text-gray-500 whitespace-nowrap">{l.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function AdminRoles() {
  return (
    <div>
      <PageHeader title="Role Management" description="Configure RBAC roles and permissions for USC-GOMS." />
      <div className="grid md:grid-cols-2 gap-5">
        {Object.values(ROLE_CONFIGS).map((role) => (
          <Card key={role.id}>
            <h3 className="font-bold text-navy-900">{role.label}</h3>
            <p className="text-sm text-gray-500 mt-1">{role.description}</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {role.permissions.allowed.map((p) => (
                <span key={p} className="text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">✔ {p}</span>
              ))}
              {role.permissions.denied.map((p) => (
                <span key={p} className="text-[10px] px-2 py-0.5 bg-red-50 text-red-700 rounded-full border border-red-200">✖ {p}</span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
