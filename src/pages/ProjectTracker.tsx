import { Plus, Filter } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { PageHeader } from '../components/ui/PageHeader';
import { projects } from '../data/dummyData';

export function ProjectTracker() {
  return (
    <div>
      <PageHeader
        title="Project and Activity Progress Tracker"
        description="Monitor USC projects and activities across all committees."
        action={
          <button className="flex items-center gap-2 px-4 py-2 bg-navy-800 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors">
            <Plus className="w-4 h-4" />
            Add Project
          </button>
        }
      />

      <Card>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="text"
            placeholder="Search projects..."
            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy-500/20 focus:border-navy-500"
          />
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-navy-800 whitespace-nowrap">Project/Activity</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800 whitespace-nowrap">Committee</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800 whitespace-nowrap">Project Head</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800 whitespace-nowrap">Status</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800 whitespace-nowrap min-w-[120px]">Progress</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800 whitespace-nowrap">Deadline</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800 whitespace-nowrap">Remarks</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 px-2 font-medium text-navy-900">{p.name}</td>
                  <td className="py-3 px-2 text-gray-600">{p.committee}</td>
                  <td className="py-3 px-2 text-gray-600 whitespace-nowrap">{p.head}</td>
                  <td className="py-3 px-2"><Badge variant={p.status}>{p.status}</Badge></td>
                  <td className="py-3 px-2"><ProgressBar value={p.progress} /></td>
                  <td className="py-3 px-2 text-gray-600 whitespace-nowrap">{p.deadline}</td>
                  <td className="py-3 px-2 text-gray-500 text-xs max-w-[200px]">{p.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
