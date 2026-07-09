import { Users, ClipboardList, FileText, Clock } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';
import {
  getCommittee, getMemberRows, getTasksByCommittee, getCouncilor,
  getTasksByCouncilor, getCouncilorWorkload, type CommitteeId, type CouncilorMembership,
} from '../../data/committees';

interface CommitteeDetailPanelProps {
  committeeId: CommitteeId;
  showActions?: boolean;
  onAssignTask?: () => void;
}

export function CommitteeDetailPanel({ committeeId, showActions, onAssignTask }: CommitteeDetailPanelProps) {
  const committee = getCommittee(committeeId);
  if (!committee) return null;

  const members = getMemberRows(committeeId);
  const tasks = getTasksByCommittee(committeeId);

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-navy-900">{committee.name}</h3>
            <p className="text-sm text-gray-500 mt-1">Chairperson: {committee.chair}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge variant={committee.complianceStatus}>{committee.complianceStatus}</Badge>
              <Badge>{committee.memberCount} Members</Badge>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-navy-900">{committee.progress}%</div>
            <div className="text-xs text-gray-500">Committee Progress</div>
            <div className="w-40 mt-2"><ProgressBar value={committee.progress} showLabel={false} /></div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <div className="p-3 bg-blue-50 rounded-lg text-center">
            <ClipboardList className="w-5 h-5 text-blue-600 mx-auto mb-1" />
            <div className="text-lg font-bold text-navy-900">{committee.activeTasks}</div>
            <div className="text-xs text-gray-500">Active Tasks</div>
          </div>
          <div className="p-3 bg-emerald-50 rounded-lg text-center">
            <div className="text-lg font-bold text-navy-900">{committee.completedTasks}</div>
            <div className="text-xs text-gray-500">Completed Tasks</div>
          </div>
          <div className="p-3 bg-amber-50 rounded-lg text-center">
            <FileText className="w-5 h-5 text-amber-600 mx-auto mb-1" />
            <div className="text-lg font-bold text-navy-900">{committee.pendingReports}</div>
            <div className="text-xs text-gray-500">Pending Reports</div>
          </div>
          <div className="p-3 bg-purple-50 rounded-lg text-center">
            <Clock className="w-5 h-5 text-purple-600 mx-auto mb-1" />
            <div className="text-sm font-bold text-navy-900">{committee.upcomingDeadline}</div>
            <div className="text-xs text-gray-500">Next Deadline</div>
          </div>
        </div>

        {showActions && onAssignTask && (
          <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-gray-100">
            <button onClick={onAssignTask} className="px-4 py-2 bg-navy-800 text-white text-sm font-medium rounded-lg hover:bg-navy-700">Assign Task</button>
            <button className="px-4 py-2 border border-navy-200 text-navy-700 text-sm font-medium rounded-lg hover:bg-navy-50">Review Submitted Task</button>
            <button className="px-4 py-2 border border-amber-300 text-amber-700 text-sm font-medium rounded-lg hover:bg-amber-50">Return for Revision</button>
            <button className="px-4 py-2 border border-emerald-300 text-emerald-700 text-sm font-medium rounded-lg hover:bg-emerald-50">Mark as Completed</button>
            <button className="px-4 py-2 bg-gold-500 text-navy-900 text-sm font-semibold rounded-lg hover:bg-gold-400">Generate Committee Report</button>
          </div>
        )}
      </Card>

      <Card title="Committee Member Masterlist">
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Councilor Name</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Position</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Role in Committee</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Assigned Tasks</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Task Status</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Due Date</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Remarks</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.councilorId} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 px-2 font-medium text-navy-900">{m.councilorName}</td>
                  <td className="py-3 px-2 text-gray-600">{m.position}</td>
                  <td className="py-3 px-2"><Badge variant={m.roleInCommittee}>{m.roleInCommittee}</Badge></td>
                  <td className="py-3 px-2 text-center text-gray-600">{m.assignedTasks}</td>
                  <td className="py-3 px-2"><Badge variant={m.taskStatus}>{m.taskStatus}</Badge></td>
                  <td className="py-3 px-2 text-gray-600 whitespace-nowrap">{m.dueDate}</td>
                  <td className="py-3 px-2 text-xs text-gray-500 max-w-[160px]">{m.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Task Assignment Board">
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Task Title</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Assigned Member</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Priority</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Status</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Due Date</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Attachment</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Remarks</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((t) => (
                <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 px-2">
                    <div className="font-medium text-navy-900">{t.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5 max-w-[200px]">{t.description}</div>
                  </td>
                  <td className="py-3 px-2 text-gray-600 whitespace-nowrap">{t.assignedMember}</td>
                  <td className="py-3 px-2"><Badge variant={t.priority}>{t.priority}</Badge></td>
                  <td className="py-3 px-2"><Badge variant={t.status}>{t.status}</Badge></td>
                  <td className="py-3 px-2 text-gray-600 whitespace-nowrap">{t.dueDate}</td>
                  <td className="py-3 px-2 text-xs text-blue-600">{t.attachment ?? '—'}</td>
                  <td className="py-3 px-2 text-xs text-gray-500">{t.remarks ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function CouncilorProfilePanel({ councilorId }: { councilorId: string }) {
  const councilor = getCouncilor(councilorId);
  if (!councilor) return null;

  const workload = getCouncilorWorkload(councilorId);
  const allTasks = getTasksByCouncilor(councilorId);

  return (
    <Card title={`Councilor Profile — ${councilor.name}`}>
      <div className="flex items-center gap-4 mb-6 p-4 bg-navy-50 rounded-lg">
        <div className="w-14 h-14 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 font-bold text-lg">
          {councilor.name.split(' ').filter((w: string) => w.length > 1).map((w: string) => w[0]).join('').slice(0, 2)}
        </div>
        <div>
          <h3 className="text-lg font-bold text-navy-900">{councilor.name}</h3>
          <p className="text-sm text-gray-500">{councilor.position}</p>
          <p className="text-xs text-gray-400 mt-1">{councilor.memberships.length} committee memberships • {workload.active} active tasks</p>
        </div>
      </div>

      <h4 className="text-sm font-semibold text-navy-800 mb-3 flex items-center gap-2">
        <Users className="w-4 h-4" /> Committee Memberships
      </h4>
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        {councilor.memberships.map((m: CouncilorMembership) => {
          const committeeTasks = allTasks.filter((t) => t.committeeId === m.committeeId);
          return (
            <div key={m.committeeId} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-navy-900 text-sm">{m.committee}</span>
                <Badge variant={m.role}>{m.role}</Badge>
              </div>
              <p className="text-xs text-gray-500 mb-3">{committeeTasks.length} task(s) assigned</p>
              {committeeTasks.map((t) => (
                <div key={t.id} className="p-2 bg-gray-50 rounded text-xs mb-1 last:mb-0">
                  <div className="font-medium text-navy-800">{t.title}</div>
                  <div className="flex gap-2 mt-1">
                    <Badge variant={t.status}>{t.status}</Badge>
                    <Badge variant={t.priority}>{t.priority}</Badge>
                    <span className="text-gray-400">{t.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
