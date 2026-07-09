import { Archive, Search, CheckCircle2, Circle, FileText, BookOpen } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { PageHeader } from '../components/ui/PageHeader';
import { turnoverArchives } from '../data/dummyData';

export function TurnoverArchive() {
  return (
    <div>
      <PageHeader
        title="Turnover and Institutional Memory Archive"
        description="Preserve institutional continuity through administration turnover records and historical archives."
      />

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search historical records..."
            className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy-500/20 focus:border-navy-500"
          />
        </div>
      </div>

      <div className="space-y-6">
        {turnoverArchives.map((archive) => {
          const completed = archive.checklist.filter((c) => c.done).length;
          const total = archive.checklist.length;
          const progress = Math.round((completed / total) * 100);

          return (
            <Card key={archive.year}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-navy-800 flex items-center justify-center">
                    <Archive className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy-900">Administration {archive.year}</h3>
                    <p className="text-sm text-gray-500">{archive.files} archived files</p>
                  </div>
                </div>
                <Badge variant={archive.status === 'Complete' ? 'Completed' : 'Ongoing'}>
                  {archive.status}
                </Badge>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-navy-800 mb-3">Turnover Checklist</h4>
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-gray-500">{completed} of {total} completed</span>
                      <span className="text-xs font-bold text-navy-800">{progress}%</span>
                    </div>
                    <ProgressBar value={progress} showLabel={false} />
                  </div>
                  <div className="space-y-2">
                    {archive.checklist.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        {item.done ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-gray-300 shrink-0" />
                        )}
                        <span className={item.done ? 'text-gray-600' : 'text-navy-900 font-medium'}>
                          {item.item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-navy-800 mb-3">Institutional Memory</h4>
                  <div className="p-4 bg-navy-50 rounded-lg border border-navy-100">
                    <div className="flex items-start gap-2">
                      <BookOpen className="w-4 h-4 text-navy-600 mt-0.5 shrink-0" />
                      <p className="text-sm text-navy-800">{archive.notes}</p>
                    </div>
                  </div>

                  <h4 className="text-sm font-semibold text-navy-800 mt-4 mb-3">Important Files Summary</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {['Resolutions Archive', 'Financial Reports', 'Project Records', 'Media Assets'].map((f) => (
                      <button
                        key={f}
                        className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-lg border border-gray-100 hover:border-navy-200 text-left transition-colors"
                      >
                        <FileText className="w-4 h-4 text-navy-500 shrink-0" />
                        <span className="text-xs font-medium text-navy-800">{f}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
