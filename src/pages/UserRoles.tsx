import { Shield, Users, Lock } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { PageHeader } from '../components/ui/PageHeader';
import { userRoles } from '../data/dummyData';

const permissionColors: Record<string, string> = {
  Read: 'bg-blue-50 text-blue-700 border-blue-200',
  Write: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Upload: 'bg-purple-50 text-purple-700 border-purple-200',
  Manage: 'bg-amber-50 text-amber-700 border-amber-200',
  Approve: 'bg-gold-500/15 text-gold-600 border-gold-500/30',
  'View Only': 'bg-gray-100 text-gray-600 border-gray-200',
};

export function UserRoles() {
  const totalUsers = userRoles.reduce((sum, r) => sum + r.count, 0);

  return (
    <div>
      <PageHeader
        title="User Roles and Access Control"
        description="Role-based permissions for USC-GOMS system access and governance functions."
      />

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card className="!p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-navy-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-navy-700" />
            </div>
            <div>
              <div className="text-2xl font-bold text-navy-900">{totalUsers}</div>
              <div className="text-xs text-gray-500">Active Users</div>
            </div>
          </div>
        </Card>
        <Card className="!p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gold-500/15 flex items-center justify-center">
              <Shield className="w-5 h-5 text-gold-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-navy-900">{userRoles.length}</div>
              <div className="text-xs text-gray-500">Defined Roles</div>
            </div>
          </div>
        </Card>
        <Card className="!p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Lock className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-navy-900">6</div>
              <div className="text-xs text-gray-500">Permission Types</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {userRoles.map((role) => (
          <Card key={role.role}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-base font-bold text-navy-900">{role.role}</h3>
                <p className="text-sm text-gray-500 mt-1">{role.description}</p>
              </div>
              <div className="text-right shrink-0 ml-4">
                <div className="text-lg font-bold text-navy-800">{role.count}</div>
                <div className="text-xs text-gray-400">users</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {role.permissions.map((perm) => (
                <span
                  key={perm}
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${permissionColors[perm]}`}
                >
                  {perm}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card title="Permission Matrix Overview" className="mt-6">
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-2 font-semibold text-navy-800">Module</th>
                {['Admin', 'Chair', 'Secretary', 'Comm. Chair', 'Councilor', 'Viewer'].map((r) => (
                  <th key={r} className="text-center py-2 px-2 font-semibold text-navy-800">{r}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {['Dashboard', 'Projects', 'Documents', 'Meetings', 'Legislative', 'Media', 'Turnover', 'User Mgmt'].map((mod) => (
                <tr key={mod} className="border-b border-gray-50">
                  <td className="py-2 px-2 font-medium text-navy-900">{mod}</td>
                  {['Manage', 'Approve', 'Manage', 'Write', 'Write', 'Read'].map((level, i) => (
                    <td key={i} className="text-center py-2 px-2">
                      <Badge variant={level === 'Manage' ? 'Approved' : level === 'Approve' ? 'Approved' : level === 'Write' ? 'Ongoing' : 'Filed'}>
                        {level}
                      </Badge>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
