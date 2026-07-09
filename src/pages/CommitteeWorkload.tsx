import { Users } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { PageHeader } from '../components/ui/PageHeader';
import { committees } from '../data/dummyData';

export function CommitteeWorkload() {
  return (
    <div>
      <PageHeader
        title="Committee and Workload Management"
        description="Track committee assignments, task distribution, and workload balance."
      />

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {committees.map((committee) => (
          <Card key={committee.name}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-navy-900">{committee.name}</h3>
                <p className="text-xs text-gray-500 mt-0.5">Chair: {committee.chair}</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Users className="w-3 h-3" />
                {committee.members}
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-gray-600">Workload</span>
                <span className="text-xs font-bold text-navy-800">{committee.workload}%</span>
              </div>
              <ProgressBar value={committee.workload} showLabel={false} />
            </div>

            <div className="space-y-3">
              {committee.tasks.map((task, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <p className="text-sm font-medium text-navy-900">{task.title}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className="text-xs text-gray-500">{task.assignee}</span>
                    <span className="text-xs text-gray-300">•</span>
                    <span className="text-xs text-gray-500">Due: {task.due}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant={task.priority}>{task.priority}</Badge>
                    <Badge variant={task.status}>{task.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
