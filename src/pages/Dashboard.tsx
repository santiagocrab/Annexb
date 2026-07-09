import {
  ClipboardList, FolderOpen, Calendar, FileText, BarChart3, Archive,
  Activity, Clock, TrendingUp,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Badge } from '../components/ui/Badge';
import { PageHeader } from '../components/ui/PageHeader';
import {
  dashboardStats, recentActivity, committeeProgress,
  upcomingDeadlines, governanceChart,
} from '../data/dummyData';

const iconMap: Record<string, typeof ClipboardList> = {
  clipboard: ClipboardList,
  folder: FolderOpen,
  calendar: Calendar,
  'file-text': FileText,
  'bar-chart': BarChart3,
  archive: Archive,
};

export function Dashboard() {
  const maxChart = Math.max(...governanceChart.map((d) => d.value));

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of USC governance activities, progress, and upcoming priorities."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {dashboardStats.map((stat) => {
          const Icon = iconMap[stat.icon];
          return (
            <Card key={stat.label} className="!p-4">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${stat.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-2xl font-bold text-navy-900">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <Card title="Recent Activity" className="lg:col-span-2">
          <div className="space-y-4">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="w-8 h-8 rounded-full bg-navy-50 flex items-center justify-center shrink-0">
                  <Activity className="w-3.5 h-3.5 text-navy-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-navy-900 font-medium">{item.action}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.user} • {item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Upcoming Deadlines">
          <div className="space-y-3">
            {upcomingDeadlines.map((d, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-navy-900">{d.title}</p>
                  <Badge variant={d.priority}>{d.priority}</Badge>
                </div>
                <div className="flex items-center gap-1.5 mt-1.5 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  {d.date}
                </div>
                <p className="text-xs text-gray-400 mt-1">{d.committee}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Committee Progress Summary">
          <div className="space-y-4">
            {committeeProgress.map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-navy-800">{c.name}</span>
                  <span className="text-xs text-gray-500">{c.completed}/{c.tasks} tasks</span>
                </div>
                <ProgressBar value={c.progress} />
              </div>
            ))}
          </div>
        </Card>

        <Card title="Overall Governance Progress">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span className="text-sm text-gray-600">Year-to-date completion rate</span>
            <span className="ml-auto text-lg font-bold text-navy-900">82%</span>
          </div>
          <div className="flex items-end justify-between gap-2 h-40 px-2">
            {governanceChart.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-medium text-navy-700">{d.value}%</span>
                <div
                  className="w-full bg-navy-700 rounded-t-md transition-all hover:bg-gold-500"
                  style={{ height: `${(d.value / maxChart) * 100}%`, minHeight: '8px' }}
                />
                <span className="text-xs text-gray-500">{d.month}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
