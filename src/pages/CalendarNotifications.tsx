import { Calendar, Bell, Mail, Clock, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { GovernanceCalendar } from '../components/calendar/GovernanceCalendar';
import { GOVERNANCE_CALENDAR_EVENTS } from '../data/governanceCalendar';
import { notifications } from '../data/dummyData';

export function CalendarNotifications() {
  return (
    <div>
      <PageHeader
        title="Calendar and Notifications"
        description="Unified view of meetings, deadlines, committee reports, and system notifications."
      />

      <GovernanceCalendar
        events={GOVERNANCE_CALENDAR_EVENTS}
        title="USC Governance Calendar"
        subtitle="Council-wide schedule — legislative sessions, meetings, deadlines, and reports."
      />

      <div className="grid lg:grid-cols-2 gap-6 mt-6">
        <Card title="Notifications">
          <div className="space-y-3">
            {notifications.map((n, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg border ${n.read ? 'bg-white border-gray-100' : 'bg-blue-50/50 border-blue-100'}`}
              >
                <div className="flex items-start gap-2">
                  {!n.read && <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />}
                  <div className={n.read ? '' : 'flex-1'}>
                    <p className="text-sm text-navy-900">{n.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Integrations">
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-navy-900">Google Calendar</p>
                <p className="text-xs text-gray-500">Sync meetings and deadlines</p>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-500 ml-auto" />
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Mail className="w-5 h-5 text-red-500" />
              <div>
                <p className="text-sm font-medium text-navy-900">Gmail</p>
                <p className="text-xs text-gray-500">Email notifications and alerts</p>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-500 ml-auto" />
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Bell className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-sm font-medium text-navy-900">Push Notifications</p>
                <p className="text-xs text-gray-500">Real-time task reminders</p>
              </div>
              <Clock className="w-4 h-4 text-gray-400 ml-auto" />
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-4 italic">
            Google Calendar and Gmail integration enabled for pilot testing.
          </p>
        </Card>
      </div>
    </div>
  );
}
