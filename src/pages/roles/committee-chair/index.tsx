import {
  Users, Clock, Bell, Plus, Upload, Video,
  FileText, CalendarDays, CheckCircle2,
} from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { ProgressBar } from '../../../components/ui/ProgressBar';
import { StatCard } from '../../../components/ui/StatCard';
import { PageHeader } from '../../../components/ui/PageHeader';
import {
  committeeChairStats, kanbanTasks, chairProjects, committeeMembers, chairNotifications,
} from '../../../data/roleData';
import { meetings } from '../../../data/dummyData';
import { CommitteeManagementModule } from '../../../components/committee/CommitteeManagementModule';
import { DEMO_CHAIR_COMMITTEE_ID } from '../../../data/committees';

const kanbanColumns = [
  { key: 'todo' as const, label: 'To Do', color: 'border-t-slate-400' },
  { key: 'ongoing' as const, label: 'Ongoing', color: 'border-t-blue-500' },
  { key: 'review' as const, label: 'For Review', color: 'border-t-amber-500' },
  { key: 'completed' as const, label: 'Completed', color: 'border-t-emerald-500' },
];

export function CommitteeDashboard() {
  return (
    <div>
      <PageHeader
        title="Information Committee Dashboard"
        description="Committee management hub — projects, tasks, and team oversight."
      />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {committeeChairStats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} color={s.color} />
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <Card title="Active Projects" className="lg:col-span-2">
          <div className="space-y-4">
            {chairProjects.map((p) => (
              <div key={p.name} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-navy-900">{p.name}</h4>
                  <span className="text-xs text-gray-500">Due {p.deadline}</span>
                </div>
                <ProgressBar value={p.progress} />
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                  <Users className="w-3 h-3" />
                  {p.members.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Notifications">
          <div className="space-y-3">
            {chairNotifications.slice(0, 4).map((n, i) => (
              <div key={i} className={`p-3 rounded-lg border ${n.read ? 'bg-white border-gray-100' : 'bg-blue-50/50 border-blue-100'}`}>
                <p className="text-sm text-navy-900">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1">{n.time}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Upcoming Deadlines">
          <div className="space-y-2">
            {[
              { title: 'USC Week promotional materials', due: 'Jul 12, 2026' },
              { title: 'Bulletin update submission', due: 'Jul 18, 2026' },
              { title: 'Q3 report outline', due: 'Jul 20, 2026' },
            ].map((d, i) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50">
                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-sm text-navy-900 flex-1">{d.title}</span>
                <span className="text-xs text-gray-500">{d.due}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Team Snapshot">
          <div className="space-y-2">
            {committeeMembers.slice(0, 5).map((m) => (
              <div key={m.name} className="flex items-center gap-3 p-2">
                <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center text-xs font-bold text-navy-700">
                  {m.name.split(' ').pop()?.[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy-900 truncate">{m.name}</p>
                  <p className="text-xs text-gray-500">{m.tasks} tasks • {m.completed} done</p>
                </div>
                <ProgressBar value={m.workload} className="w-20" showLabel={false} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}


export function TaskBoard() {
  return (
    <div>
      <PageHeader
        title="Committee Task Board"
        description="Kanban-style task management for Information Committee."
        action={
          <button className="flex items-center gap-2 px-4 py-2 bg-navy-800 text-white text-sm font-medium rounded-lg">
            <Plus className="w-4 h-4" /> Assign Task
          </button>
        }
      />

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        {kanbanColumns.map((col) => (
          <div key={col.key} className={`bg-gray-100 rounded-lg border-t-4 ${col.color}`}>
            <div className="p-3 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-navy-900">{col.label}</h3>
              <span className="text-xs bg-white px-2 py-0.5 rounded-full text-gray-600 font-medium">
                {kanbanTasks[col.key].length}
              </span>
            </div>
            <div className="p-3 space-y-3 min-h-[200px]">
              {kanbanTasks[col.key].map((task) => (
                <div key={task.id} className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                  <p className="text-sm font-medium text-navy-900">{task.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{task.assignee}</p>
                  <div className="flex items-center justify-between mt-2">
                    <Badge variant={task.priority}>{task.priority}</Badge>
                    <span className="text-xs text-gray-400">{task.due}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


export function ChairProjectTracker() {
  return (
    <div>
      <PageHeader
        title="Project Tracker"
        description="Timeline, progress, assigned members, and deliverables."
      />

      <div className="space-y-6">
        {chairProjects.map((p) => (
          <Card key={p.name}>
            <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-navy-900">{p.name}</h3>
                <p className="text-sm text-gray-500">Deadline: {p.deadline}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-navy-900">{p.progress}%</div>
                <div className="text-xs text-gray-500">{p.completed}/{p.deliverables} deliverables</div>
              </div>
            </div>
            <ProgressBar value={p.progress} />
            <div className="mt-4 flex flex-wrap gap-2">
              {p.members.map((m) => (
                <span key={m} className="px-2 py-1 bg-navy-50 text-navy-700 text-xs rounded-full">{m}</span>
              ))}
            </div>
            <div className="mt-4 flex gap-1">
              {[1, 2, 3, 4, 5].map((step) => (
                <div
                  key={step}
                  className={`flex-1 h-2 rounded-full ${step <= p.completed ? 'bg-emerald-500' : step === p.completed + 1 ? 'bg-gold-500' : 'bg-gray-200'}`}
                />
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}


export function MemberManagement() {
  return (
    <div>
      <PageHeader
        title="Member Management"
        description="Committee masterlist, attendance, workloads, and individual progress."
      />

      <Card>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Member</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Role</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Attendance</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Tasks</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800 min-w-[120px]">Workload</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Progress</th>
              </tr>
            </thead>
            <tbody>
              {committeeMembers.map((m) => (
                <tr key={m.name} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center text-xs font-bold text-navy-800">
                        {m.name.split(' ').pop()?.[0]}
                      </div>
                      <span className="font-medium text-navy-900">{m.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2"><Badge>{m.role}</Badge></td>
                  <td className="py-3 px-2 text-gray-600">{m.attendance}%</td>
                  <td className="py-3 px-2 text-gray-600">{m.completed}/{m.tasks}</td>
                  <td className="py-3 px-2"><ProgressBar value={m.workload} /></td>
                  <td className="py-3 px-2">
                    <Badge variant={m.completed === m.tasks ? 'Completed' : 'Ongoing'}>
                      {Math.round((m.completed / m.tasks) * 100)}%
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}


export function CommitteeDocuments() {
  const files = [
    { name: 'Q2 Information Committee Report', category: 'Committee Reports', date: 'Jun 30, 2026', access: 'Council Members' },
    { name: 'USC Week 2026 Planning Document', category: 'Committee Files', date: 'Jun 15, 2026', access: 'Committee Only' },
    { name: 'Q3 Report Template', category: 'Templates', date: 'Jul 3, 2026', access: 'Committee Only' },
    { name: 'Bulletin Content Guidelines', category: 'Memoranda', date: 'May 20, 2026', access: 'Committee Only' },
  ];

  return (
    <div>
      <PageHeader
        title="Committee Document Repository"
        description="Upload reports, manage committee files, memoranda, and templates."
        action={
          <button className="flex items-center gap-2 px-4 py-2 bg-gold-500 text-navy-900 text-sm font-semibold rounded-lg">
            <Upload className="w-4 h-4" /> Upload Report
          </button>
        }
      />

      <div className="grid sm:grid-cols-4 gap-3 mb-6">
        {['Committee Reports', 'Committee Files', 'Memoranda', 'Templates'].map((cat) => (
          <div key={cat} className="p-3 bg-white border border-gray-200 rounded-lg text-center">
            <FileText className="w-5 h-5 text-navy-600 mx-auto mb-1" />
            <div className="text-xs font-medium text-navy-800">{cat}</div>
          </div>
        ))}
      </div>

      <Card>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Document</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Category</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Date</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Access</th>
              </tr>
            </thead>
            <tbody>
              {files.map((f, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 px-2 font-medium text-navy-900">{f.name}</td>
                  <td className="py-3 px-2"><Badge>{f.category}</Badge></td>
                  <td className="py-3 px-2 text-gray-600">{f.date}</td>
                  <td className="py-3 px-2 text-gray-600">{f.access}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}


export function CommitteeMeetings() {
  const committeeMeetings = meetings.filter((m) => m.title.includes('Committee') || m.title.includes('Regular'));

  return (
    <div>
      <PageHeader
        title="Meeting Management"
        description="Schedule meetings, upload minutes, and track attendance."
        action={
          <button className="flex items-center gap-2 px-4 py-2 bg-navy-800 text-white text-sm font-medium rounded-lg">
            <Plus className="w-4 h-4" /> Schedule Meeting
          </button>
        }
      />

      <div className="space-y-4">
        {committeeMeetings.map((m, i) => (
          <Card key={i}>
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="flex-1">
                <h3 className="font-bold text-navy-900">{m.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{m.date} • {m.time}</p>
                <div className="flex items-center gap-2 mt-2 text-sm text-blue-600">
                  <Video className="w-4 h-4" /> {m.meetLink}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Agenda</div>
                  <Badge variant={m.agendaStatus}>{m.agendaStatus}</Badge>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Minutes</div>
                  <Badge variant={m.minutesStatus}>{m.minutesStatus}</Badge>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 border border-navy-200 text-navy-700 text-xs font-medium rounded-lg">View Agenda</button>
                <button className="px-3 py-1.5 border border-gray-200 text-gray-600 text-xs font-medium rounded-lg">
                  <Upload className="w-3 h-3 inline mr-1" />Minutes
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}


export function ChairNotificationsPage() {
  return (
    <div>
      <PageHeader title="Notifications" description="Pending approvals, upcoming events, and new assignments." />

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <StatCard label="Pending Approvals" value={2} icon={CheckCircle2} color="bg-amber-50 text-amber-700" />
        <StatCard label="Upcoming Events" value={3} icon={CalendarDays} color="bg-blue-50 text-blue-700" />
        <StatCard label="New Assignments" value={1} icon={Bell} color="bg-emerald-50 text-emerald-700" />
      </div>

      <Card title="All Notifications">
        <div className="space-y-3">
          {chairNotifications.map((n, i) => (
            <div key={i} className={`flex items-start gap-3 p-4 rounded-lg border ${n.read ? 'bg-white border-gray-100' : 'bg-blue-50/50 border-blue-100'}`}>
              <Bell className={`w-4 h-4 mt-0.5 shrink-0 ${n.read ? 'text-gray-400' : 'text-blue-600'}`} />
              <div className="flex-1">
                <p className="text-sm text-navy-900">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1">{n.time}</p>
              </div>
              <Badge>{n.type}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function CommitteeMgmt() {
  return (
    <CommitteeManagementModule
      title="Information Committee — Management"
      description="Manage your committee: overview, member masterlist, and task assignment board."
      showChairActions
      filterCommitteeIds={[DEMO_CHAIR_COMMITTEE_ID]}
      initialCommitteeId={DEMO_CHAIR_COMMITTEE_ID}
    />
  );
}
