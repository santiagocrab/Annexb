import {
  ListTodo, Clock, Bell, Upload, Download, FileText, Megaphone,
  Calendar, TrendingUp,
} from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { ProgressBar } from '../../../components/ui/ProgressBar';
import { StatCard } from '../../../components/ui/StatCard';
import { PageHeader } from '../../../components/ui/PageHeader';
import {
  memberAssignments, memberProjects, memberCalendar,
  memberAnnouncements, memberNotifications, memberFiles,
} from '../../../data/roleData';
import {
  getCouncilor, getTasksByCouncilor, getCouncilorWorkload, DEMO_COUNCILOR_ID,
} from '../../../data/committees';
import { CouncilorProfilePanel } from '../../../components/committee/CommitteeDetailPanel';

export function MemberDashboard() {
  const councilor = getCouncilor(DEMO_COUNCILOR_ID)!;
  const workload = getCouncilorWorkload(DEMO_COUNCILOR_ID);
  const tasks = getTasksByCouncilor(DEMO_COUNCILOR_ID).filter((t) => t.status !== 'Completed');

  return (
    <div>
      <PageHeader
        title="My Dashboard"
        description={`Personal overview for ${councilor.name} — ${councilor.memberships.length} committee memberships.`}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard label="My Tasks" value={workload.active} color="bg-blue-50 text-blue-700" />
        <StatCard label="My Committees" value={councilor.memberships.length} color="bg-navy-50 text-navy-700" />
        <StatCard label="Assigned Projects" value={2} color="bg-emerald-50 text-emerald-700" />
        <StatCard label="Notifications" value={5} color="bg-amber-50 text-amber-700" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="My Tasks (All Committees)" className="lg:col-span-2">
          <div className="space-y-3">
            {tasks.map((a) => (
              <div key={a.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full shrink-0 ${a.priority === 'Urgent' || a.priority === 'High' ? 'bg-red-500' : a.priority === 'Medium' ? 'bg-amber-500' : 'bg-gray-400'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy-900">{a.title}</p>
                  <p className="text-xs text-gray-500">{a.committee} • Due {a.dueDate}</p>
                </div>
                <Badge variant={a.status}>{a.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Recent Notifications">
          <div className="space-y-3">
            {memberNotifications.slice(0, 4).map((n, i) => (
              <div key={i} className={`p-3 rounded-lg border ${n.read ? 'border-gray-100' : 'bg-blue-50/50 border-blue-100'}`}>
                <p className="text-sm text-navy-900">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1">{n.time}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <Card title="Assigned Projects">
          {memberProjects.map((p) => (
            <div key={p.name} className="mb-4 last:mb-0">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-navy-900">{p.name}</span>
                <span className="text-xs text-gray-500">{p.completed}/{p.tasks} tasks</span>
              </div>
              <ProgressBar value={p.personalProgress} />
            </div>
          ))}
        </Card>

        <Card title="Upcoming Deadlines">
          <div className="space-y-2">
            {memberCalendar.filter((e) => e.type === 'deadline').map((e, i) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50">
                <Clock className="w-4 h-4 text-red-500 shrink-0" />
                <span className="text-sm text-navy-900 flex-1">{e.title}</span>
                <span className="text-xs text-gray-500">{e.date}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}



export function MyAssignments() {
  return (
    <div>
      <PageHeader title="My Assignments" description="All tasks assigned to you with status and priority." />

      <Card>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Task</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Assigned By</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Due Date</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Status</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Priority</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Action</th>
              </tr>
            </thead>
            <tbody>
              {memberAssignments.map((a, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 px-2 font-medium text-navy-900">{a.task}</td>
                  <td className="py-3 px-2 text-gray-600">{a.assignedBy}</td>
                  <td className="py-3 px-2 text-gray-600 whitespace-nowrap">{a.due}</td>
                  <td className="py-3 px-2"><Badge variant={a.status}>{a.status}</Badge></td>
                  <td className="py-3 px-2"><Badge variant={a.priority}>{a.priority}</Badge></td>
                  <td className="py-3 px-2">
                    {a.status !== 'Completed' && (
                      <button className="text-xs text-navy-700 font-medium hover:underline">Update</button>
                    )}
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



export function MemberProjectProgress() {
  return (
    <div>
      <PageHeader title="Project Progress" description="Your personal progress alongside committee-wide completion." />

      <div className="space-y-6">
        {memberProjects.map((p) => (
          <Card key={p.name}>
            <h3 className="text-lg font-bold text-navy-900 mb-4">{p.name}</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-navy-800">My Progress</span>
                  <span className="text-lg font-bold text-navy-900">{p.personalProgress}%</span>
                </div>
                <ProgressBar value={p.personalProgress} />
                <p className="text-xs text-gray-500 mt-2">{p.completed} of {p.tasks} tasks completed</p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-navy-800">Committee Progress</span>
                  <span className="text-lg font-bold text-emerald-700">{p.committeeProgress}%</span>
                </div>
                <ProgressBar value={p.committeeProgress} />
                <p className="text-xs text-gray-500 mt-2">Information Committee overall</p>
              </div>
            </div>
            <div className="mt-4 p-3 bg-navy-50 rounded-lg flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-navy-600" />
              <span className="text-sm text-navy-800">
                You are {p.personalProgress >= p.committeeProgress ? 'ahead of' : 'contributing to'} committee targets
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}



export function MemberCalendarPage() {
  const julyDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const eventDays = [12, 15, 18, 20, 22];

  return (
    <div>
      <PageHeader title="My Calendar" description="Meetings, deadlines, and committee activities." />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="July 2026">
          <div className="grid grid-cols-7 gap-1 text-center">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i} className="text-xs font-semibold text-gray-500 py-2">{d}</div>
            ))}
            {Array.from({ length: 2 }).map((_, i) => <div key={`e-${i}`} />)}
            {julyDays.map((day) => {
              const hasEvent = eventDays.includes(day);
              const isToday = day === 9;
              return (
                <div
                  key={day}
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm ${
                    isToday ? 'bg-navy-800 text-white font-bold' :
                    hasEvent ? 'bg-gold-500/15 text-navy-900 font-medium border border-gold-500/30' :
                    'text-gray-600'
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Upcoming Events">
          <div className="space-y-3">
            {memberCalendar.map((e, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 rounded-lg bg-navy-800 text-white flex flex-col items-center justify-center text-xs font-bold shrink-0">
                  <span>Jul</span>
                  <span>{e.date.split(' ')[1]}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-navy-900">{e.title}</p>
                  <p className="text-xs text-gray-500">{e.time}</p>
                </div>
                <Badge variant={e.type === 'meeting' ? 'Ongoing' : 'Pending'}>
                  {e.type === 'meeting' ? 'Meeting' : 'Deadline'}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}



export function MemberRepository() {
  return (
    <div>
      <PageHeader
        title="Repository"
        description="View committee files, download templates, and upload assigned documents."
        action={
          <button className="flex items-center gap-2 px-4 py-2 bg-gold-500 text-navy-900 text-sm font-semibold rounded-lg">
            <Upload className="w-4 h-4" /> Upload Deliverable
          </button>
        }
      />

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        {['View Committee Files', 'Download Templates', 'Upload Documents'].map((action) => (
          <div key={action} className="p-4 bg-white border border-gray-200 rounded-lg text-center">
            <FileText className="w-6 h-6 text-navy-600 mx-auto mb-2" />
            <div className="text-xs font-medium text-navy-800">{action}</div>
          </div>
        ))}
      </div>

      <Card title="Available Files">
        <div className="space-y-3">
          {memberFiles.map((f, i) => (
            <div key={i} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg hover:border-navy-200 transition-colors">
              <FileText className="w-5 h-5 text-navy-500 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-navy-900">{f.name}</p>
                <p className="text-xs text-gray-500">{f.type} • {f.date}</p>
              </div>
              <button className="p-2 text-gray-400 hover:text-navy-700 rounded-lg hover:bg-gray-50">
                <Download className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}



export function AnnouncementsPage() {
  return (
    <div>
      <PageHeader title="Announcements" description="Committee and USC-wide announcements." />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Committee Announcements">
          <div className="space-y-4">
            {memberAnnouncements.committee.map((a, i) => (
              <div key={i} className="p-4 bg-navy-50/50 rounded-lg border border-navy-100">
                <div className="flex items-start gap-2">
                  <Megaphone className="w-4 h-4 text-navy-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-navy-900">{a.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{a.author} • {a.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="USC Announcements">
          <div className="space-y-4">
            {memberAnnouncements.usc.map((a, i) => (
              <div key={i} className="p-4 bg-gold-500/5 rounded-lg border border-gold-500/20">
                <div className="flex items-start gap-2">
                  <Megaphone className="w-4 h-4 text-gold-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-navy-900">{a.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{a.author} • {a.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}



export function MemberNotificationsPage() {
  return (
    <div>
      <PageHeader title="Notifications" description="Task assignments, deadline reminders, and meeting alerts." />

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <StatCard label="New Tasks" value={1} icon={ListTodo} color="bg-blue-50 text-blue-700" />
        <StatCard label="Deadline Reminders" value={2} icon={Clock} color="bg-amber-50 text-amber-700" />
        <StatCard label="Meeting Reminders" value={1} icon={Calendar} color="bg-purple-50 text-purple-700" />
      </div>

      <Card title="All Notifications">
        <div className="space-y-3">
          {memberNotifications.map((n, i) => (
            <div key={i} className={`flex items-start gap-3 p-4 rounded-lg border ${n.read ? 'bg-white border-gray-100' : 'bg-blue-50/50 border-blue-100'}`}>
              <Bell className={`w-4 h-4 mt-0.5 shrink-0 ${n.read ? 'text-gray-400' : 'text-blue-600'}`} />
              <div className="flex-1">
                <p className="text-sm text-navy-900">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1">{n.time}</p>
              </div>
              <Badge>
                {n.type === 'assignment' ? 'New Task' : n.type === 'deadline' ? 'Deadline' : n.type === 'meeting' ? 'Meeting' : 'Update'}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
export function MyCommittees() {
  const councilor = getCouncilor(DEMO_COUNCILOR_ID)!;
  const allTasks = getTasksByCouncilor(DEMO_COUNCILOR_ID);
  return (
    <div>
      <PageHeader title="My Committees" description="All committees where you serve as a member, with tasks grouped by committee." />
      <div className="space-y-6">
        {councilor.memberships.map((m) => {
          const committeeTasks = allTasks.filter((t) => t.committeeId === m.committeeId);
          return (
            <Card key={m.committeeId} title={m.committee}>
              <div className="flex items-center gap-2 mb-4">
                <Badge variant={m.role}>{m.role}</Badge>
                <span className="text-xs text-gray-500">{committeeTasks.length} task(s)</span>
              </div>
              {committeeTasks.map((t) => (
                <div key={t.id} className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 bg-gray-50 rounded-lg mb-2 last:mb-0">
                  <div className="flex-1"><p className="text-sm font-medium text-navy-900">{t.title}</p><p className="text-xs text-gray-500">{t.description}</p></div>
                  <Badge variant={t.priority}>{t.priority}</Badge>
                  <Badge variant={t.status}>{t.status}</Badge>
                  <span className="text-xs text-gray-500">{t.dueDate}</span>
                  <button className="px-2 py-1 text-xs bg-gold-500 text-navy-900 font-medium rounded">Upload Deliverable</button>
                  <button className="px-2 py-1 text-xs border border-navy-200 text-navy-700 rounded">Submit Update</button>
                </div>
              ))}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function CouncilorProfilePage() {
  return (
    <div>
      <PageHeader title="Councilor Profile" description="Multi-committee membership with tasks per committee." />
      <CouncilorProfilePanel councilorId={DEMO_COUNCILOR_ID} />
      <Card title="Task History" className="mt-6">
        {getTasksByCouncilor(DEMO_COUNCILOR_ID).filter((t) => t.status === 'Completed').map((t) => (
          <div key={t.id} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg mb-2">
            <Badge variant="Completed">Completed</Badge>
            <span className="text-sm text-navy-900 flex-1">{t.title}</span>
            <span className="text-xs text-gray-500">{t.committee}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}
