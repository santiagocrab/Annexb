import {
  Clock, Crown, User, FileText, Plus, Upload,
  CheckCircle2, RotateCcw, Bell, ChevronRight, Shield,
} from 'lucide-react';
import { useState } from 'react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { StatCard } from '../../../components/ui/StatCard';
import { PageHeader } from '../../../components/ui/PageHeader';
import { useCouncilor } from '../../../context/CouncilorContext';
import { CommitteeDetailPanel } from '../../../components/committee/CommitteeDetailPanel';
import { AssignTaskModal } from '../../../components/committee/CommitteeTabs';
import {
  getCouncilor, getTasksByCouncilor, getTasksAssignedByCouncilor,
  getChairCommittees, getMemberCommittees, getPendingReportsForChair,
  getUpcomingDeadlinesForCouncilor, getCommitteeRole, canManageCommittee,
  type CommitteeId, isChairRole,
} from '../../../data/committees';
import { getPermissionsForCommittee } from '../../../utils/committeePermissions';
import { getCouncilorCalendarEvents } from '../../../data/governanceCalendar';
import { GovernanceCalendar } from '../../../components/calendar/GovernanceCalendar';
import { memberNotifications, memberFiles } from '../../../data/roleData';

function RoleBadge({ role }: { role: string }) {
  return <Badge variant={role}>{role}</Badge>;
}

export function CouncilorDashboard() {
  const { councilorId } = useCouncilor();
  const councilor = getCouncilor(councilorId)!;
  const chaired = getChairCommittees(councilorId);
  const memberOf = getMemberCommittees(councilorId);
  const myTasks = getTasksByCouncilor(councilorId).filter((t) => t.status !== 'Completed');
  const assignedByMe = getTasksAssignedByCouncilor(councilorId);
  const pendingReports = getPendingReportsForChair(councilorId);
  const deadlines = getUpcomingDeadlinesForCouncilor(councilorId);

  return (
    <div>
      <PageHeader
        title={`Welcome, ${councilor.name}`}
        description="One councilor account — committee-specific roles and permissions apply per committee."
      />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <StatCard label="Committees (Chair)" value={chaired.length} color="bg-gold-500/15 text-gold-700" />
        <StatCard label="Committees (Member)" value={memberOf.length} color="bg-navy-50 text-navy-700" />
        <StatCard label="My Active Tasks" value={myTasks.length} color="bg-blue-50 text-blue-700" />
        <StatCard label="Tasks I Assigned" value={assignedByMe.length} color="bg-purple-50 text-purple-700" />
        <StatCard label="Pending Reports" value={pendingReports.length} color="bg-amber-50 text-amber-700" />
      </div>

      <Card title="Committee Memberships" className="mb-6">
        <div className="flex flex-wrap gap-2">
          {councilor.memberships.map((m) => (
            <div key={m.committeeId} className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${isChairRole(m.role) ? 'border-gold-500/40 bg-gold-500/5' : 'border-gray-200 bg-gray-50'}`}>
              {isChairRole(m.role) ? <Crown className="w-3.5 h-3.5 text-gold-600" /> : <User className="w-3.5 h-3.5 text-navy-500" />}
              <span className="text-sm font-medium text-navy-900">{m.committee}</span>
              <RoleBadge role={m.role} />
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3 flex items-center gap-1">
          <Shield className="w-3 h-3" />
          Permissions are committee-specific — chair privileges apply only in committees where you hold a chair role.
        </p>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {chaired.length > 0 && (
          <Card title="Committees I Chair">
            {chaired.map((m) => (
              <div key={m.committeeId} className="p-4 bg-gold-500/5 border border-gold-500/20 rounded-lg mb-3 last:mb-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-navy-900">{m.committee}</span>
                  <RoleBadge role={m.role} />
                </div>
                <p className="text-xs text-gray-500 mb-2">You can assign tasks, review submissions, and manage this committee.</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="text-gray-600">{getTasksAssignedByCouncilor(councilorId).filter((t) => t.committeeId === m.committeeId).length} tasks assigned</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-600">{pendingReports.filter((r) => r.committeeId === m.committeeId).length} pending reports</span>
                </div>
              </div>
            ))}
          </Card>
        )}

        {memberOf.length > 0 && (
          <Card title="Committees Where I Am a Member">
            {memberOf.map((m) => {
              const tasks = getTasksByCouncilor(councilorId).filter((t) => t.committeeId === m.committeeId && t.status !== 'Completed');
              return (
                <div key={m.committeeId} className="p-4 bg-gray-50 border border-gray-200 rounded-lg mb-3 last:mb-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-navy-900">{m.committee}</span>
                    <RoleBadge role={m.role} />
                  </div>
                  <p className="text-xs text-gray-500">{tasks.length} active task(s) assigned to you</p>
                </div>
              );
            })}
          </Card>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Upcoming Deadlines (All Committees)">
          <div className="space-y-2">
            {deadlines.slice(0, 6).map((d, i) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50">
                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy-900 truncate">{d.title}</p>
                  <p className="text-xs text-gray-500">{d.committee}</p>
                </div>
                <Badge variant={d.type === 'report' ? 'Pending' : d.priority}>{d.date}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Recent Notifications">
          {memberNotifications.slice(0, 4).map((n, i) => (
            <div key={i} className={`p-3 rounded-lg border mb-2 last:mb-0 ${n.read ? 'border-gray-100' : 'bg-blue-50/50 border-blue-100'}`}>
              <p className="text-sm text-navy-900">{n.message}</p>
              <p className="text-xs text-gray-400 mt-1">{n.time}</p>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

export function MyCommitteesPage() {
  const { councilorId } = useCouncilor();
  const councilor = getCouncilor(councilorId)!;
  const chaired = getChairCommittees(councilorId);
  const memberOf = getMemberCommittees(councilorId);
  const myTasks = getTasksByCouncilor(councilorId);
  const assignedByMe = getTasksAssignedByCouncilor(councilorId);
  const pendingReports = getPendingReportsForChair(councilorId);
  const deadlines = getUpcomingDeadlinesForCouncilor(councilorId);
  const [selectedCommittee, setSelectedCommittee] = useState<CommitteeId | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  if (selectedCommittee) {
    const role = getCommitteeRole(councilorId, selectedCommittee);
    const canManage = canManageCommittee(councilorId, selectedCommittee);
    return (
      <div>
        <button onClick={() => setSelectedCommittee(null)} className="text-sm text-navy-600 hover:underline mb-4 flex items-center gap-1">
          ← Back to My Committees
        </button>
        <div className="mb-4 flex items-center gap-2">
          <span className="text-sm text-gray-500">Your role in this committee:</span>
          {role && <RoleBadge role={role} />}
          {canManage && <Badge variant="Approved">Chair privileges active</Badge>}
        </div>
        <CommitteeDetailPanel
          committeeId={selectedCommittee}
          showActions={canManage}
          onAssignTask={() => setModalOpen(true)}
        />
        <AssignTaskModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          committeeName={councilor.memberships.find((m) => m.committeeId === selectedCommittee)?.committee}
        />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="My Committees"
        description={`${councilor.name} — roles and permissions vary per committee assignment.`}
      />

      {/* Committees where Chairperson */}
      <section className="mb-8">
        <h3 className="text-sm font-bold text-navy-900 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Crown className="w-4 h-4 text-gold-600" /> Committees Where I Am Chairperson
        </h3>
        {chaired.length === 0 ? (
          <p className="text-sm text-gray-500">You are not chairperson of any committee.</p>
        ) : (
          <div className="space-y-6">
            {chaired.map((m) => {
              const committeeTasks = assignedByMe.filter((t) => t.committeeId === m.committeeId);
              const reports = pendingReports.filter((r) => r.committeeId === m.committeeId);
              const perms = getPermissionsForCommittee(councilorId, m.committeeId)!;
              return (
                <Card key={m.committeeId}>
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                    <div>
                      <button onClick={() => setSelectedCommittee(m.committeeId)} className="text-lg font-bold text-navy-900 hover:text-navy-700 flex items-center gap-2">
                        {m.committee} <ChevronRight className="w-4 h-4" />
                      </button>
                      <div className="flex gap-2 mt-2"><RoleBadge role={m.role} /></div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {perms.canAssignTasks && <button className="px-3 py-1.5 bg-navy-800 text-white text-xs font-medium rounded-lg"><Plus className="w-3 h-3 inline mr-1" />Assign Task</button>}
                      {perms.canReviewSubmissions && <button className="px-3 py-1.5 border border-navy-200 text-navy-700 text-xs font-medium rounded-lg">Review Submission</button>}
                      {perms.canReturnForRevision && <button className="px-3 py-1.5 border border-amber-300 text-amber-700 text-xs font-medium rounded-lg"><RotateCcw className="w-3 h-3 inline mr-1" />Return</button>}
                      {perms.canMarkCompleted && <button className="px-3 py-1.5 border border-emerald-300 text-emerald-700 text-xs font-medium rounded-lg"><CheckCircle2 className="w-3 h-3 inline mr-1" />Complete</button>}
                      {perms.canUploadReports && <button className="px-3 py-1.5 bg-gold-500 text-navy-900 text-xs font-semibold rounded-lg">Generate Report</button>}
                    </div>
                  </div>

                  {reports.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-xs font-semibold text-navy-700 uppercase mb-2">Pending Reports (as Chair)</h4>
                      {reports.map((r) => (
                        <div key={r.id} className="flex items-center gap-3 p-3 bg-amber-50/50 rounded-lg mb-2">
                          <FileText className="w-4 h-4 text-amber-600" />
                          <span className="text-sm text-navy-900 flex-1">{r.title}</span>
                          <Badge variant={r.status}>{r.status}</Badge>
                          <span className="text-xs text-gray-500">{r.dueDate}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <h4 className="text-xs font-semibold text-navy-700 uppercase mb-2">Tasks I Assigned to Others</h4>
                  {committeeTasks.length === 0 ? (
                    <p className="text-sm text-gray-500">No tasks assigned yet.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead><tr className="border-b border-gray-200">
                          <th className="text-left py-2 font-semibold text-navy-800">Task</th>
                          <th className="text-left py-2 font-semibold text-navy-800">Assigned To</th>
                          <th className="text-left py-2 font-semibold text-navy-800">Status</th>
                          <th className="text-left py-2 font-semibold text-navy-800">Due</th>
                        </tr></thead>
                        <tbody>
                          {committeeTasks.map((t) => (
                            <tr key={t.id} className="border-b border-gray-50">
                              <td className="py-2 font-medium text-navy-900">{t.title}</td>
                              <td className="py-2 text-gray-600">{t.assignedMember}</td>
                              <td className="py-2"><Badge variant={t.status}>{t.status}</Badge></td>
                              <td className="py-2 text-gray-600">{t.dueDate}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Committees where Member */}
      <section className="mb-8">
        <h3 className="text-sm font-bold text-navy-900 uppercase tracking-wider mb-4 flex items-center gap-2">
          <User className="w-4 h-4 text-navy-600" /> Committees Where I Am a Member
        </h3>
        <div className="space-y-4">
          {memberOf.map((m) => {
            const tasks = myTasks.filter((t) => t.committeeId === m.committeeId);
            return (
              <Card key={m.committeeId}>
                <div className="flex items-center justify-between mb-3">
                  <button onClick={() => setSelectedCommittee(m.committeeId)} className="font-bold text-navy-900 hover:underline flex items-center gap-2">
                    {m.committee} <ChevronRight className="w-4 h-4" />
                  </button>
                  <RoleBadge role={m.role} />
                </div>
                <p className="text-xs text-gray-500 mb-3">Member view — view assigned tasks, update progress, upload deliverables.</p>
                {tasks.map((t) => (
                  <div key={t.id} className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 bg-gray-50 rounded-lg mb-2 last:mb-0">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-navy-900">{t.title}</p>
                      <p className="text-xs text-gray-500">Assigned by {t.assignedBy} • Due {t.dueDate}</p>
                    </div>
                    <Badge variant={t.priority}>{t.priority}</Badge>
                    <Badge variant={t.status}>{t.status}</Badge>
                    <div className="flex gap-2">
                      <button className="px-2 py-1 text-xs bg-gold-500 text-navy-900 font-medium rounded flex items-center gap-1"><Upload className="w-3 h-3" />Deliverable</button>
                      <button className="px-2 py-1 text-xs border border-navy-200 text-navy-700 rounded">Submit Update</button>
                    </div>
                  </div>
                ))}
              </Card>
            );
          })}
        </div>
      </section>

      {/* Cross-committee deadlines */}
      <Card title="Upcoming Deadlines Across All Committees">
        <div className="space-y-2">
          {deadlines.map((d, i) => (
            <div key={i} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
              <Clock className="w-4 h-4 text-red-500 shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-navy-900">{d.title}</p>
                <p className="text-xs text-gray-500">{d.committee} • {d.type === 'report' ? 'Report deadline' : 'Task deadline'}</p>
              </div>
              <span className="text-xs font-medium text-navy-700">{d.date}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function MyAssignmentsPage() {
  const { councilorId } = useCouncilor();
  const tasks = getTasksByCouncilor(councilorId);

  return (
    <div>
      <PageHeader title="My Assignments" description="All tasks assigned to you, grouped by committee." />
      {[...new Set(tasks.map((t) => t.committeeId))].map((committeeId) => {
        const committeeTasks = tasks.filter((t) => t.committeeId === committeeId);
        const committeeName = committeeTasks[0]?.committee ?? committeeId;
        const role = getCommitteeRole(councilorId, committeeId as CommitteeId);
        return (
          <Card key={committeeId} title={committeeName} className="mb-4">
            <div className="mb-3">{role && <RoleBadge role={role} />}</div>
            <div className="overflow-x-auto -mx-5 px-5">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-gray-200">
                  <th className="text-left py-2 font-semibold text-navy-800">Task</th>
                  <th className="text-left py-2 font-semibold text-navy-800">Assigned By</th>
                  <th className="text-left py-2 font-semibold text-navy-800">Due</th>
                  <th className="text-left py-2 font-semibold text-navy-800">Priority</th>
                  <th className="text-left py-2 font-semibold text-navy-800">Status</th>
                  <th className="text-left py-2 font-semibold text-navy-800">Action</th>
                </tr></thead>
                <tbody>
                  {committeeTasks.map((t) => (
                    <tr key={t.id} className="border-b border-gray-50">
                      <td className="py-2 font-medium text-navy-900">{t.title}</td>
                      <td className="py-2 text-gray-600">{t.assignedBy}</td>
                      <td className="py-2 text-gray-600">{t.dueDate}</td>
                      <td className="py-2"><Badge variant={t.priority}>{t.priority}</Badge></td>
                      <td className="py-2"><Badge variant={t.status}>{t.status}</Badge></td>
                      <td className="py-2">
                        {t.status !== 'Completed' && (
                          <button className="text-xs text-navy-700 font-medium hover:underline">Update</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

export function CouncilorCalendarPage() {
  const { councilorId } = useCouncilor();
  const events = getCouncilorCalendarEvents(councilorId);

  return (
    <div>
      <PageHeader
        title="My Calendar"
        description="Legislative sessions, committee meetings, task deadlines, and report submissions across all your committees."
      />
      <GovernanceCalendar
        events={events}
        title="Councilor Calendar"
        subtitle="Color-coded view of your governance schedule — click any day for details."
      />
    </div>
  );
}

export function CouncilorRepositoryPage() {
  return (
    <div>
      <PageHeader title="Repository" description="Committee files and templates from all your committee memberships." action={
        <button className="flex items-center gap-2 px-4 py-2 bg-gold-500 text-navy-900 text-sm font-semibold rounded-lg"><Upload className="w-4 h-4" />Upload Deliverable</button>
      } />
      <Card>
        {memberFiles.map((f, i) => (
          <div key={i} className="flex items-center gap-3 p-3 border-b border-gray-50 last:border-0">
            <FileText className="w-5 h-5 text-navy-500" />
            <div className="flex-1"><p className="text-sm font-medium text-navy-900">{f.name}</p><p className="text-xs text-gray-500">{f.type}</p></div>
            <span className="text-xs text-gray-400">{f.date}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}

export function CouncilorNotificationsPage() {
  return (
    <div>
      <PageHeader title="Notifications" description="Task assignments, deadlines, and committee reminders." />
      <Card>
        {memberNotifications.map((n, i) => (
          <div key={i} className={`flex items-start gap-3 p-4 border-b border-gray-50 last:border-0 ${!n.read ? 'bg-blue-50/30' : ''}`}>
            <Bell className="w-4 h-4 text-navy-600 mt-0.5" />
            <div><p className="text-sm text-navy-900">{n.message}</p><p className="text-xs text-gray-400 mt-1">{n.time}</p></div>
          </div>
        ))}
      </Card>
    </div>
  );
}

export function CouncilorProfilePage() {
  const { councilorId } = useCouncilor();
  const councilor = getCouncilor(councilorId)!;

  return (
    <div>
      <PageHeader title="Councilor Profile" description="Complete committee assignment overview." />
      <Card>
        <div className="flex items-center gap-4 p-4 bg-navy-50 rounded-lg mb-6">
          <div className="w-16 h-16 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 font-bold text-xl">
            {councilor.name.split(' ').filter((w) => w.length > 1).map((w) => w[0]).join('').slice(-2)}
          </div>
          <div>
            <h3 className="text-xl font-bold text-navy-900">{councilor.name}</h3>
            <p className="text-sm text-gray-500">{councilor.position}</p>
            <p className="text-xs text-gray-400 mt-1">{councilor.memberships.length} committee assignments</p>
          </div>
        </div>
        <h4 className="text-sm font-semibold text-navy-800 mb-3">All Committee Assignments</h4>
        <div className="space-y-3">
          {councilor.memberships.map((m) => (
            <div key={m.committeeId} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <span className="text-sm font-medium text-navy-900">{m.committee}</span>
              <RoleBadge role={m.role} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
