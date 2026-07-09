import {
  FolderKanban, FileText, Calendar, BarChart3, Megaphone, Users,
  Clock, AlertTriangle, TrendingUp,
} from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { ProgressBar } from '../../../components/ui/ProgressBar';
import { StatCard } from '../../../components/ui/StatCard';
import { PageHeader } from '../../../components/ui/PageHeader';
import {
  chairpersonStats, pendingApprovals, chairAnnouncements,
  legislativeItems, chairAnalytics, delayedProjects,
} from '../../../data/roleData';
import {
  committeeProgress, upcomingDeadlines, governanceChart, projects,
} from '../../../data/dummyData';
import { CommitteeManagementModule } from '../../../components/committee/CommitteeManagementModule';
import { COMMITTEES, COUNCILORS, getCouncilorWorkload } from '../../../data/committees';
import { CouncilWideCalendarView } from '../../../components/calendar/CouncilWideCalendarView';

export function ExecutiveDashboard() {
  const maxChart = Math.max(...governanceChart.map((d) => d.value));
  const pendingReports = COMMITTEES.filter((c) => c.pendingReports > 0).length;

  return (
    <div>
      <PageHeader title="Executive Dashboard" description="Council-wide performance overview and executive priorities." />
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {chairpersonStats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} color={s.color} />
        ))}
      </div>
      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <StatCard label="All Committees" value={20} icon={Users} color="bg-navy-50 text-navy-700" />
        <StatCard label="Pending Reports" value={pendingReports} icon={FileText} color="bg-amber-50 text-amber-700" />
        <StatCard label="Delayed Tasks" value={2} icon={AlertTriangle} color="bg-red-50 text-red-700" />
        <StatCard label="Multi-Committee Councilors" value={COUNCILORS.filter((c) => c.memberships.length > 1).length} icon={Users} color="bg-purple-50 text-purple-700" />
      </div>
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <Card title="Overall Council Performance" className="lg:col-span-2">
          <div className="flex items-end gap-2 h-36 mb-4">
            {governanceChart.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-medium text-navy-700">{d.value}%</span>
                <div className="w-full bg-gradient-to-t from-navy-800 to-navy-600 rounded-t-md" style={{ height: `${(d.value / maxChart) * 100}%`, minHeight: '8px' }} />
                <span className="text-xs text-gray-500">{d.month}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Pending Approvals">
          <div className="space-y-3">
            {pendingApprovals.slice(0, 4).map((a, i) => (
              <div key={i} className="p-3 bg-amber-50/50 rounded-lg border border-amber-100">
                <p className="text-sm font-medium text-navy-900">{a.title}</p>
                <p className="text-xs text-gray-500 mt-1">{a.submittedBy} • {a.date}</p>
                <div className="mt-2"><Badge variant={a.priority}>{a.priority}</Badge></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="Committee Progress Summary">
          {committeeProgress.map((c) => (
            <div key={c.name} className="mb-3 last:mb-0">
              <div className="flex justify-between mb-1"><span className="text-sm text-navy-800">{c.name}</span><span className="text-xs text-gray-500">{c.completed}/{c.tasks}</span></div>
              <ProgressBar value={c.progress} />
            </div>
          ))}
        </Card>
        <Card title="Upcoming Deadlines">
          {upcomingDeadlines.map((d, i) => (
            <div key={i} className="flex items-start gap-2 p-2 rounded-lg hover:bg-gray-50 mb-2">
              <Clock className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
              <div><p className="text-sm font-medium text-navy-900">{d.title}</p><p className="text-xs text-gray-500">{d.date}</p></div>
            </div>
          ))}
        </Card>
        <div className="space-y-6">
          <Card title="Recent Announcements">
            {chairAnnouncements.map((a, i) => (
              <div key={i} className="flex items-start gap-2 mb-3 last:mb-0">
                <Megaphone className="w-4 h-4 text-navy-500 mt-0.5" />
                <div><p className="text-sm text-navy-900">{a.title}</p><p className="text-xs text-gray-400">{a.date}</p></div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

export function CommitteeManagement() {
  return (
    <CommitteeManagementModule
      title="Committee Management — All 20 Standing Committees"
      description="Monitor all USC committees, member masterlists, and task assignments. Edit committee names in src/data/committees.ts per IRG."
    />
  );
}

export function ProjectMonitoring() {
  return (
    <div>
      <PageHeader title="Project Monitoring" description="Track progress and delayed projects across all committees." />
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <StatCard label="Total Projects" value={12} icon={FolderKanban} color="bg-blue-50 text-blue-700" />
        <StatCard label="Avg. Completion" value="68%" icon={TrendingUp} color="bg-emerald-50 text-emerald-700" />
        <StatCard label="Delayed" value={2} icon={AlertTriangle} color="bg-red-50 text-red-700" />
      </div>
      {delayedProjects.length > 0 && (
        <Card title="Delayed Projects" className="mb-6">
          {delayedProjects.map((p, i) => (
            <div key={i} className="flex items-center gap-3 p-4 bg-red-50/50 rounded-lg border border-red-100 mb-3 last:mb-0">
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
              <div className="flex-1"><p className="font-medium text-navy-900">{p.name}</p><p className="text-xs text-gray-500">{p.committee}</p></div>
              <ProgressBar value={p.progress} className="w-32" />
              <Badge variant="Delayed">{p.daysOverdue}d overdue</Badge>
            </div>
          ))}
        </Card>
      )}
      <Card title="All Committee Projects">
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 font-semibold text-navy-800">Project</th>
              <th className="text-left py-3 px-2 font-semibold text-navy-800">Committee</th>
              <th className="text-left py-3 px-2 font-semibold text-navy-800">Status</th>
              <th className="text-left py-3 px-2 font-semibold text-navy-800">Progress</th>
              <th className="text-left py-3 px-2 font-semibold text-navy-800">Deadline</th>
            </tr></thead>
            <tbody>
              {projects.map((p, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-3 px-2 font-medium text-navy-900">{p.name}</td>
                  <td className="py-3 px-2 text-gray-600">{p.committee}</td>
                  <td className="py-3 px-2"><Badge variant={p.status}>{p.status}</Badge></td>
                  <td className="py-3 px-2"><ProgressBar value={p.progress} /></td>
                  <td className="py-3 px-2 text-gray-600">{p.deadline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card title="Councilor Workload — Multi-Committee" className="mt-6">
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 font-semibold text-navy-800">Councilor</th>
              <th className="text-left py-3 px-2 font-semibold text-navy-800">Committees</th>
              <th className="text-left py-3 px-2 font-semibold text-navy-800">Active Tasks</th>
            </tr></thead>
            <tbody>
              {COUNCILORS.filter((c) => c.memberships.length > 1).map((c) => {
                const w = getCouncilorWorkload(c.id);
                return (
                  <tr key={c.id} className="border-b border-gray-50">
                    <td className="py-3 px-2 font-medium text-navy-900">{c.name}</td>
                    <td className="py-3 px-2 text-gray-600 text-xs">{c.memberships.map((m) => m.committee).join(' • ')}</td>
                    <td className="py-3 px-2"><Badge variant={w.active > 3 ? 'High' : 'Medium'}>{w.active} active</Badge></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function LegislativeMonitoring() {
  return (
    <div>
      <PageHeader
        title="Legislative Sessions"
        description="Coordinate legislative sessions, track bills, resolutions, and executive orders — managed by the Vice Chairperson."
      />
      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="Bills">{legislativeItems.bills.map((b) => (
          <div key={b.no} className="p-3 bg-gray-50 rounded-lg mb-3 last:mb-0">
            <div className="font-semibold text-sm text-navy-800">{b.no}</div>
            <p className="text-sm text-navy-900 mt-1">{b.title}</p>
            <div className="mt-2"><Badge variant={b.status}>{b.status}</Badge></div>
          </div>
        ))}</Card>
        <Card title="Resolutions">{legislativeItems.resolutions.map((r) => (
          <div key={r.no} className={`p-3 rounded-lg mb-3 last:mb-0 ${r.no === 'Res. No. 31' ? 'bg-gold-500/10 border border-gold-500/30' : 'bg-gray-50'}`}>
            <div className="font-semibold text-sm text-navy-800">{r.no}</div>
            <p className="text-sm text-navy-900 mt-1">{r.title}</p>
            <div className="mt-2"><Badge variant={r.status}>{r.status}</Badge></div>
          </div>
        ))}</Card>
        <Card title="Executive Orders">{legislativeItems.executiveOrders.map((eo) => (
          <div key={eo.no} className="p-3 bg-navy-50 rounded-lg mb-3 last:mb-0">
            <div className="font-semibold text-sm text-navy-800">{eo.no}</div>
            <p className="text-sm text-navy-900 mt-1">{eo.title}</p>
            <div className="mt-2"><Badge variant="Approved">{eo.status}</Badge></div>
          </div>
        ))}</Card>
      </div>
    </div>
  );
}

export function ApprovalsPage() {
  return (
    <div>
      <PageHeader title="Approvals Center" description="Review, approve, or return committee reports and submissions." />
      <Card title="Pending Review Queue">
        {pendingApprovals.map((a, i) => (
          <div key={i} className="flex flex-col lg:flex-row lg:items-center gap-4 p-4 border border-gray-100 rounded-lg mb-4 last:mb-0">
            <div className="flex-1">
              <h4 className="font-medium text-navy-900">{a.title}</h4>
              <p className="text-sm text-gray-500 mt-1">{a.type} • {a.submittedBy} • {a.date}</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-emerald-600 text-white text-xs font-medium rounded-lg">Approve</button>
              <button className="px-4 py-2 bg-navy-800 text-white text-xs font-medium rounded-lg">Review</button>
              <button className="px-4 py-2 border border-amber-300 text-amber-700 text-xs font-medium rounded-lg">Return</button>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

export function AnalyticsPage() {
  return (
    <div>
      <PageHeader title="Council Analytics" description="Productivity, compliance, and performance insights." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Project Completion" value={`${chairAnalytics.projectCompletion}%`} icon={TrendingUp} color="bg-emerald-50 text-emerald-700" />
        <StatCard label="Meeting Attendance" value={`${chairAnalytics.meetingAttendance}%`} icon={Calendar} color="bg-blue-50 text-blue-700" />
        <StatCard label="Submission Compliance" value={`${chairAnalytics.submissionCompliance}%`} icon={FileText} color="bg-purple-50 text-purple-700" />
        <StatCard label="Active Committees" value={20} icon={BarChart3} color="bg-navy-50 text-navy-700" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Committee Productivity">
          {chairAnalytics.committeeProductivity.map((c) => (
            <div key={c.name} className="mb-4 last:mb-0">
              <div className="flex justify-between mb-1"><span className="text-sm text-navy-800">{c.name}</span><span className="text-sm font-bold">{c.score}%</span></div>
              <ProgressBar value={c.score} showLabel={false} />
            </div>
          ))}
        </Card>
        <Card title="All 20 Committees — Performance">
          <div className="max-h-80 overflow-y-auto space-y-2">
            {COMMITTEES.map((c) => (
              <div key={c.id} className="flex items-center gap-2">
                <span className="text-xs text-navy-800 flex-1 truncate">{c.name}</span>
                <div className="w-20"><ProgressBar value={c.progress} showLabel={false} /></div>
                <Badge variant={c.complianceStatus}>{c.complianceStatus}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export function ChairpersonCalendarPage() {
  return (
    <CouncilWideCalendarView
      pageTitle="Council Calendar"
      pageDescription="Executive view of committee activities, executive meetings, deadlines, and reports — legislative sessions are coordinated by the Vice Chairperson."
      calendarTitle="Chairperson — Council Calendar"
      calendarSubtitle="All 20 committees • executive meetings • council-wide deadlines and reports"
      excludeTypes={['legislative']}
    />
  );
}
