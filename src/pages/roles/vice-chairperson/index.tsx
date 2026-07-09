import {
  Users, FolderKanban, ClipboardCheck, Bell,
  AlertTriangle, CheckCircle2, RotateCcw, Send, TrendingUp,
} from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { ProgressBar } from '../../../components/ui/ProgressBar';
import { StatCard } from '../../../components/ui/StatCard';
import { PageHeader } from '../../../components/ui/PageHeader';
import { COMMITTEES, COMMITTEE_TASKS } from '../../../data/committees';
import { projects } from '../../../data/dummyData';
import { CouncilWideCalendarView } from '../../../components/calendar/CouncilWideCalendarView';

const delayedTasks = COMMITTEE_TASKS.filter((t) => t.status === 'Returned' || t.priority === 'Urgent');
const pendingReports = COMMITTEES.filter((c) => c.pendingReports > 0);
const avgProgress = Math.round(COMMITTEES.reduce((s, c) => s + c.progress, 0) / COMMITTEES.length);
const complianceRate = Math.round((COMMITTEES.filter((c) => c.complianceStatus === 'Compliant').length / COMMITTEES.length) * 100);

export function VCOverview() {
  return (
    <div>
      <PageHeader title="Vice Chairperson — Executive Overview" description="Operational supervision and coordination across all USC standing committees." />
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <StatCard label="Active Committees" value={20} color="bg-navy-50 text-navy-700" />
        <StatCard label="Pending Reports" value={pendingReports.length} color="bg-amber-50 text-amber-700" />
        <StatCard label="Upcoming Meetings" value={8} color="bg-purple-50 text-purple-700" />
        <StatCard label="Delayed Deliverables" value={delayedTasks.length} color="bg-red-50 text-red-700" />
        <StatCard label="Compliance Rate" value={`${complianceRate}%`} color="bg-emerald-50 text-emerald-700" />
        <StatCard label="Overall Progress" value={`${avgProgress}%`} color="bg-blue-50 text-blue-700" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Committee Performance Summary">
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {COMMITTEES.slice(0, 10).map((c) => (
              <div key={c.id} className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy-900 truncate">{c.name}</p>
                  <p className="text-xs text-gray-500">{c.chair}</p>
                </div>
                <div className="w-24"><ProgressBar value={c.progress} showLabel={false} /></div>
                <Badge variant={c.complianceStatus}>{c.complianceStatus}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Priority Alerts">
          <div className="space-y-3">
            {delayedTasks.map((t) => (
              <div key={t.id} className="p-3 bg-red-50/50 rounded-lg border border-red-100 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-navy-900">{t.title}</p>
                  <p className="text-xs text-gray-500">{t.committee} • {t.assignedMember}</p>
                </div>
              </div>
            ))}
            {pendingReports.slice(0, 3).map((c) => (
              <div key={c.id} className="p-3 bg-amber-50/50 rounded-lg border border-amber-100 flex items-start gap-2">
                <ClipboardCheck className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-navy-900">Pending report: {c.name}</p>
                  <p className="text-xs text-gray-500">Chair: {c.chair}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export function CommitteeSupervision() {
  return (
    <div>
      <PageHeader title="Committee Supervision" description="Monitor all committees, chairpersons, workloads, and compliance." />
      <Card>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Committee</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Chairperson</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Members</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Projects</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800 min-w-[100px]">Progress</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Reports</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Compliance</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Remarks</th>
              </tr>
            </thead>
            <tbody>
              {COMMITTEES.map((c) => (
                <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 px-2 font-medium text-navy-900">{c.name}</td>
                  <td className="py-3 px-2 text-gray-600 whitespace-nowrap">{c.chair}</td>
                  <td className="py-3 px-2 text-center text-gray-600">{c.memberCount}</td>
                  <td className="py-3 px-2 text-center text-gray-600">{c.activeTasks}</td>
                  <td className="py-3 px-2"><ProgressBar value={c.progress} /></td>
                  <td className="py-3 px-2 text-center"><Badge variant={c.pendingReports ? 'Pending' : 'Completed'}>{c.pendingReports || '—'}</Badge></td>
                  <td className="py-3 px-2"><Badge variant={c.complianceStatus}>{c.complianceStatus}</Badge></td>
                  <td className="py-3 px-2 text-xs text-gray-500 max-w-[140px]">{c.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function VCProjectCoordination() {
  return (
    <div>
      <PageHeader title="Project Coordination" description="Monitor ongoing USC projects, timelines, and inter-committee collaborations." />
      <div className="space-y-4">
        {projects.map((p) => (
          <Card key={p.name}>
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="flex-1">
                <h3 className="font-bold text-navy-900">{p.name}</h3>
                <p className="text-sm text-gray-500">{p.committee} • Head: {p.head}</p>
                <p className="text-xs text-gray-400 mt-1">{p.remarks}</p>
              </div>
              <Badge variant={p.status}>{p.status}</Badge>
              <div className="w-full lg:w-40"><ProgressBar value={p.progress} /></div>
              <span className="text-xs text-gray-500 whitespace-nowrap">{p.deadline}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function VCReportManagement() {
  const reports = COMMITTEES.filter((c) => c.pendingReports > 0).map((c) => ({
    committee: c.name, chair: c.chair, status: 'Submitted', date: 'Jul 7, 2026',
  }));

  return (
    <div>
      <PageHeader title="Report Management" description="Receive, review, endorse, or return committee reports to the Chairperson." />
      <div className="grid sm:grid-cols-4 gap-3 mb-6">
        {['Receive Reports', 'Review Submissions', 'Return for Revision', 'Endorse to Chairperson'].map((a) => (
          <div key={a} className="p-3 bg-white border border-gray-200 rounded-lg text-center text-xs font-medium text-navy-800">{a}</div>
        ))}
      </div>
      <Card title="Submitted Committee Reports">
        <div className="space-y-4">
          {[...reports, { committee: 'Information Committee', chair: 'Hon. James Remegio', status: 'For Review', date: 'Jul 8, 2026' }].map((r, i) => (
            <div key={i} className="flex flex-col lg:flex-row lg:items-center gap-4 p-4 border border-gray-100 rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-navy-900">Q2 Committee Report — {r.committee}</h4>
                <p className="text-sm text-gray-500">Submitted by {r.chair} • {r.date}</p>
              </div>
              <Badge variant={r.status === 'For Review' ? 'For Review' : 'Pending'}>{r.status}</Badge>
              <div className="flex gap-2">
                <button className="flex items-center gap-1 px-3 py-1.5 bg-navy-800 text-white text-xs font-medium rounded-lg"><CheckCircle2 className="w-3 h-3" />Review</button>
                <button className="flex items-center gap-1 px-3 py-1.5 border border-amber-300 text-amber-700 text-xs font-medium rounded-lg"><RotateCcw className="w-3 h-3" />Return</button>
                <button className="flex items-center gap-1 px-3 py-1.5 bg-gold-500 text-navy-900 text-xs font-semibold rounded-lg"><Send className="w-3 h-3" />Endorse</button>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-4 w-full py-2 border border-navy-200 text-navy-700 text-sm font-medium rounded-lg hover:bg-navy-50">
          Generate Consolidated Committee Report
        </button>
      </Card>
    </div>
  );
}

export function VCMeetingCoordination() {
  return (
    <div>
      <PageHeader title="Meeting Coordination" description="View schedules, attendance summaries, and meeting compliance." />
      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Committee Meeting Schedules">
          {COMMITTEES.slice(0, 6).map((c) => (
            <div key={c.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-navy-900">{c.name}</p>
                <p className="text-xs text-gray-500">Next: Jul {12 + (COMMITTEES.indexOf(c) % 8)}, 2026</p>
              </div>
              <Badge variant="Scheduled">Scheduled</Badge>
            </div>
          ))}
        </Card>
        <Card title="Attendance Summary">
          {COMMITTEES.slice(0, 6).map((c) => (
            <div key={c.id} className="mb-3 last:mb-0">
              <div className="flex justify-between mb-1">
                <span className="text-sm text-navy-800">{c.name.replace(' Committee', '')}</span>
                <span className="text-xs font-bold">{75 + (c.progress % 20)}%</span>
              </div>
              <ProgressBar value={75 + (c.progress % 20)} showLabel={false} />
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

export function VCNotifications() {
  const notifs = [
    { msg: 'Grievance Committee report overdue', type: 'Missed Deadline', time: '1h ago' },
    { msg: 'Information Committee Q2 report submitted', type: 'Submission', time: '3h ago' },
    { msg: 'External Affairs MOA deadline in 2 days', type: 'Deadline', time: '5h ago' },
    { msg: 'New project assigned: USC Week coordination', type: 'Assignment', time: 'Yesterday' },
    { msg: 'Rules Committee meeting reminder — Jul 15', type: 'Reminder', time: 'Yesterday' },
  ];
  return (
    <div>
      <PageHeader title="Notifications" description="Pending submissions, deadlines, and committee reminders." />
      <Card>
        <div className="space-y-3">
          {notifs.map((n, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-gray-100">
              <Bell className="w-4 h-4 text-navy-600 mt-0.5" />
              <div className="flex-1"><p className="text-sm text-navy-900">{n.msg}</p><p className="text-xs text-gray-400 mt-1">{n.time}</p></div>
              <Badge>{n.type}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function VCAnalytics() {
  return (
    <div>
      <PageHeader title="Council Analytics" description="Committee performance, compliance, attendance, and project statistics." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Completion Rate" value={`${avgProgress}%`} icon={TrendingUp} color="bg-emerald-50 text-emerald-700" />
        <StatCard label="Submission Compliance" value={`${complianceRate}%`} icon={ClipboardCheck} color="bg-blue-50 text-blue-700" />
        <StatCard label="Avg. Attendance" value="86%" icon={Users} color="bg-purple-50 text-purple-700" />
        <StatCard label="Projects On Track" value="9/12" icon={FolderKanban} color="bg-navy-50 text-navy-700" />
      </div>
      <Card title="Committee Completion Rate">
        <div className="space-y-3">
          {COMMITTEES.map((c) => (
            <div key={c.id}>
              <div className="flex justify-between mb-1"><span className="text-sm text-navy-800">{c.name}</span><span className="text-xs font-bold">{c.progress}%</span></div>
              <ProgressBar value={c.progress} showLabel={false} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function ViceChairCalendarPage() {
  return (
    <CouncilWideCalendarView
      pageTitle="Council Calendar"
      pageDescription="Full council schedule including legislative sessions, all committee meetings, deliverables, and report deadlines."
      calendarTitle="Vice Chairperson — Council Calendar"
      calendarSubtitle="Legislative sessions • all standing committees • meetings • deadlines and reports"
    />
  );
}
