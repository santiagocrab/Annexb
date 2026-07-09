import { Scale, Plus } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { PageHeader } from '../components/ui/PageHeader';
import { legislativeMeasures } from '../data/dummyData';

const statusCounts = {
  Filed: legislativeMeasures.filter((m) => m.status === 'Filed').length,
  'Under Deliberation': legislativeMeasures.filter((m) => m.status === 'Under Deliberation').length,
  Approved: legislativeMeasures.filter((m) => m.status === 'Approved').length,
  Returned: legislativeMeasures.filter((m) => m.status === 'Returned').length,
  Archived: legislativeMeasures.filter((m) => m.status === 'Archived').length,
};

export function LegislativeTracker() {
  return (
    <div>
      <PageHeader
        title="Legislative Tracker"
        description="Track resolutions and bills from filing through approval and archival."
        action={
          <button className="flex items-center gap-2 px-4 py-2 bg-navy-800 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors">
            <Plus className="w-4 h-4" />
            File New Measure
          </button>
        }
      />

      <div className="flex flex-wrap gap-3 mb-6">
        {Object.entries(statusCounts).map(([status, count]) => (
          <div key={status} className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg">
            <Badge variant={status}>{status}</Badge>
            <span className="text-sm font-bold text-navy-900">{count}</span>
          </div>
        ))}
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Scale className="w-5 h-5 text-navy-600" />
          <span className="text-sm font-medium text-gray-600">All Legislative Measures</span>
        </div>

        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-navy-800 whitespace-nowrap">Measure No.</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Title</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800 whitespace-nowrap">Author/s</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800 whitespace-nowrap">Status</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800 whitespace-nowrap">Date Filed</th>
                <th className="text-left py-3 px-2 font-semibold text-navy-800">Latest Action</th>
              </tr>
            </thead>
            <tbody>
              {legislativeMeasures.map((m, i) => (
                <tr key={i} className={`border-b border-gray-50 hover:bg-gray-50/50 ${m.no === 'Res. No. 31' ? 'bg-gold-500/5' : ''}`}>
                  <td className="py-3 px-2 font-semibold text-navy-800 whitespace-nowrap">{m.no}</td>
                  <td className="py-3 px-2 font-medium text-navy-900">{m.title}</td>
                  <td className="py-3 px-2 text-gray-600 whitespace-nowrap">{m.authors}</td>
                  <td className="py-3 px-2"><Badge variant={m.status}>{m.status}</Badge></td>
                  <td className="py-3 px-2 text-gray-600 whitespace-nowrap">{m.filed}</td>
                  <td className="py-3 px-2 text-gray-500 text-xs">{m.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
