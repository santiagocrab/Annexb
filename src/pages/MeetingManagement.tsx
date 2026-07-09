import { Plus, Video, FileText, Upload, ExternalLink } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { PageHeader } from '../components/ui/PageHeader';
import { meetings } from '../data/dummyData';

export function MeetingManagement() {
  return (
    <div>
      <PageHeader
        title="Meeting Management"
        description="Schedule, manage, and document USC legislative and committee meetings."
        action={
          <button className="flex items-center gap-2 px-4 py-2 bg-navy-800 text-white text-sm font-medium rounded-lg hover:bg-navy-700 transition-colors">
            <Plus className="w-4 h-4" />
            Create Meeting
          </button>
        }
      />

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card className="!p-4 text-center">
          <div className="text-2xl font-bold text-navy-900">5</div>
          <div className="text-xs text-gray-500 mt-1">Scheduled Meetings</div>
        </Card>
        <Card className="!p-4 text-center">
          <div className="text-2xl font-bold text-emerald-600">2</div>
          <div className="text-xs text-gray-500 mt-1">Agendas Published</div>
        </Card>
        <Card className="!p-4 text-center">
          <div className="text-2xl font-bold text-amber-600">1</div>
          <div className="text-xs text-gray-500 mt-1">Minutes Pending</div>
        </Card>
      </div>

      <div className="space-y-4">
        {meetings.map((m, i) => (
          <Card key={i}>
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="flex-1">
                <h3 className="text-base font-bold text-navy-900">{m.title}</h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-gray-600">
                  <span>{m.date} • {m.time}</span>
                  <span>Presiding: {m.officer}</span>
                </div>
                <div className="flex items-center gap-2 mt-2 text-sm text-blue-600">
                  <Video className="w-4 h-4" />
                  <span className="truncate">{m.meetLink}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Agenda</div>
                  <Badge variant={m.agendaStatus}>{m.agendaStatus}</Badge>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Minutes</div>
                  <Badge variant={m.minutesStatus}>{m.minutesStatus}</Badge>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-navy-200 text-navy-700 text-xs font-medium rounded-lg hover:bg-navy-50">
                  <FileText className="w-3.5 h-3.5" />
                  View Agenda
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 text-gray-600 text-xs font-medium rounded-lg hover:bg-gray-50">
                  <Upload className="w-3.5 h-3.5" />
                  Upload Minutes
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
