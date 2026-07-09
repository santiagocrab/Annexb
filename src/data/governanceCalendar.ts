import {
  getUpcomingDeadlinesForCouncilor,
  getTasksByCouncilor,
  COMMITTEE_TASKS,
  COMMITTEES,
  PENDING_REPORTS,
  type TaskPriority,
} from './committees';
import { meetings, upcomingDeadlines, projects } from './dummyData';

export type CalendarEventType =
  | 'legislative'
  | 'meeting'
  | 'deadline'
  | 'report'
  | 'task'
  | 'executive';

export interface GovernanceCalendarEvent {
  id: string;
  date: string;
  title: string;
  type: CalendarEventType;
  time?: string;
  committee?: string;
  description?: string;
  priority?: TaskPriority;
  location?: string;
}

export const CALENDAR_EVENT_STYLES: Record<
  CalendarEventType,
  {
    label: string;
    dot: string;
    bg: string;
    border: string;
    text: string;
    pill: string;
    ring: string;
    gradient: string;
  }
> = {
  legislative: {
    label: 'Legislative Session',
    dot: 'bg-gold-500',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-950',
    pill: 'bg-gold-500 text-navy-900',
    ring: 'ring-amber-300',
    gradient: 'from-amber-400 to-gold-500',
  },
  meeting: {
    label: 'Committee Meeting',
    dot: 'bg-violet-500',
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    text: 'text-violet-950',
    pill: 'bg-violet-600 text-white',
    ring: 'ring-violet-300',
    gradient: 'from-violet-500 to-purple-600',
  },
  deadline: {
    label: 'Deadline',
    dot: 'bg-rose-500',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-950',
    pill: 'bg-rose-600 text-white',
    ring: 'ring-rose-300',
    gradient: 'from-rose-500 to-red-600',
  },
  report: {
    label: 'Committee Report',
    dot: 'bg-emerald-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-950',
    pill: 'bg-emerald-600 text-white',
    ring: 'ring-emerald-300',
    gradient: 'from-emerald-500 to-teal-600',
  },
  task: {
    label: 'Assigned Task',
    dot: 'bg-sky-500',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-950',
    pill: 'bg-sky-600 text-white',
    ring: 'ring-sky-300',
    gradient: 'from-sky-500 to-blue-600',
  },
  executive: {
    label: 'Executive Meeting',
    dot: 'bg-navy-600',
    bg: 'bg-navy-50',
    border: 'border-navy-200',
    text: 'text-navy-950',
    pill: 'bg-navy-800 text-white',
    ring: 'ring-navy-400',
    gradient: 'from-navy-600 to-navy-900',
  },
};

const MONTH_MAP: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

export const CALENDAR_TODAY = new Date(2026, 6, 9);

export function parseDisplayDate(str: string): string {
  const m = str.match(/^(\w{3})\s+(\d{1,2}),?\s+(\d{4})$/);
  if (!m) return str;
  const month = MONTH_MAP[m[1]];
  if (month === undefined) return str;
  const day = m[2].padStart(2, '0');
  const monthStr = String(month + 1).padStart(2, '0');
  return `${m[3]}-${monthStr}-${day}`;
}

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDisplayDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export const GOVERNANCE_CALENDAR_EVENTS: GovernanceCalendarEvent[] = [
  {
    id: 'leg-jul-12',
    date: '2026-07-12',
    title: 'Regular Legislative Session',
    type: 'legislative',
    time: '2:00 PM – 5:00 PM',
    location: 'USC Session Hall',
    description: 'Agenda published — GOMS pilot evaluation on docket.',
  },
  {
    id: 'meet-rules-jul-15',
    date: '2026-07-15',
    title: 'Rules & Development — Special Meeting',
    type: 'meeting',
    time: '10:00 AM – 12:00 PM',
    committee: 'Rules and Development Committee',
    location: 'Conference Room B',
  },
  {
    id: 'meet-info-jul-15',
    date: '2026-07-15',
    title: 'Information Committee Meeting',
    type: 'meeting',
    time: '10:00 AM – 11:30 AM',
    committee: 'Information Committee',
    location: 'USC Board Room',
  },
  {
    id: 'deadline-usc-week-jul-15',
    date: '2026-07-15',
    title: 'USC Week Final Report Due',
    type: 'deadline',
    time: '11:59 PM',
    committee: 'Information Committee',
    priority: 'High',
  },
  {
    id: 'exec-jul-18',
    date: '2026-07-18',
    title: 'Executive Committee Meeting',
    type: 'executive',
    time: '3:00 PM – 4:30 PM',
    location: 'Office of the Chairperson',
  },
  {
    id: 'deadline-bulletin-jul-18',
    date: '2026-07-18',
    title: 'Student Information Bulletin Update',
    type: 'task',
    time: '11:59 PM',
    committee: 'Information Committee',
    priority: 'Medium',
  },
  {
    id: 'report-q3-jul-20',
    date: '2026-07-20',
    title: 'Q3 Committee Reports Due',
    type: 'report',
    time: '11:59 PM',
    committee: 'All Committees',
    priority: 'High',
    description: 'Submit via USC-GOMS Report Management module.',
  },
  {
    id: 'deadline-outline-jul-20',
    date: '2026-07-20',
    title: 'Q3 Report Outline Due',
    type: 'deadline',
    time: '11:59 PM',
    committee: 'Information Committee',
    priority: 'High',
  },
  {
    id: 'deadline-partner-jul-22',
    date: '2026-07-22',
    title: 'Campus Partner Contact List',
    type: 'task',
    time: '11:59 PM',
    committee: 'Information Committee',
    priority: 'Low',
  },
  {
    id: 'meet-media-jul-14',
    date: '2026-07-14',
    title: 'Media Committee Working Session',
    type: 'meeting',
    time: '1:00 PM – 2:30 PM',
    committee: 'Media Committee',
  },
  {
    id: 'task-promo-jul-12',
    date: '2026-07-12',
    title: 'USC Week Promotional Materials',
    type: 'task',
    time: '5:00 PM',
    committee: 'Information Committee',
    priority: 'High',
  },
  {
    id: 'report-q2-jul-20',
    date: '2026-07-20',
    title: 'Q2 Information Committee Report',
    type: 'report',
    time: '11:59 PM',
    committee: 'Information Committee',
    priority: 'High',
  },
  {
    id: 'leg-jul-26',
    date: '2026-07-26',
    title: 'Regular Legislative Session',
    type: 'legislative',
    time: '2:00 PM – 5:00 PM',
    location: 'USC Session Hall',
  },
  {
    id: 'meet-finance-jul-24',
    date: '2026-07-24',
    title: 'Finance Committee Budget Review',
    type: 'meeting',
    time: '9:00 AM – 11:00 AM',
    committee: 'Finance Committee',
  },
  {
    id: 'deadline-goms-jul-10',
    date: '2026-07-10',
    title: 'GOMS Implementation Guidelines',
    type: 'deadline',
    time: '11:59 PM',
    committee: 'Rules and Development Committee',
    priority: 'Urgent',
  },
  {
    id: 'task-social-jul-14',
    date: '2026-07-14',
    title: 'Social Media Content Plan Review',
    type: 'task',
    time: '11:59 PM',
    committee: 'Media Committee',
    priority: 'Medium',
  },
  {
    id: 'report-media-jul-18',
    date: '2026-07-18',
    title: 'Q2 Media Coverage Report',
    type: 'report',
    time: '11:59 PM',
    committee: 'Media Committee',
    priority: 'Medium',
  },
  {
    id: 'meet-academic-jul-25',
    date: '2026-07-25',
    title: 'Academic Affairs Coordination',
    type: 'meeting',
    time: '2:00 PM – 3:00 PM',
    committee: 'Academic Affairs Committee',
  },
  {
    id: 'deadline-press-jul-11',
    date: '2026-07-11',
    title: 'USC Week Press Release Draft',
    type: 'task',
    time: '11:59 PM',
    committee: 'Information Committee',
    priority: 'High',
  },
  {
    id: 'leg-aug-2',
    date: '2026-08-02',
    title: 'Special Legislative Session — Budget',
    type: 'legislative',
    time: '3:00 PM – 6:00 PM',
    location: 'USC Session Hall',
  },
  {
    id: 'report-all-aug-5',
    date: '2026-08-05',
    title: 'Mid-Year Council Report Compilation',
    type: 'report',
    time: '11:59 PM',
    committee: 'All Committees',
    priority: 'High',
  },
];

export function getCouncilorCalendarEvents(councilorId: string): GovernanceCalendarEvent[] {
  const seen = new Set<string>();
  const events: GovernanceCalendarEvent[] = [];

  const add = (event: GovernanceCalendarEvent) => {
    if (seen.has(event.id)) return;
    seen.add(event.id);
    events.push(event);
  };

  GOVERNANCE_CALENDAR_EVENTS.forEach(add);

  getUpcomingDeadlinesForCouncilor(councilorId).forEach((d, i) => {
    add({
      id: `councilor-deadline-${i}-${d.title}`,
      date: parseDisplayDate(d.date),
      title: d.title,
      type: d.type === 'report' ? 'report' : 'deadline',
      committee: d.committee,
      time: '11:59 PM',
      priority: d.priority,
    });
  });

  getTasksByCouncilor(councilorId)
    .filter((t) => t.status !== 'Completed')
    .forEach((t) => {
      add({
        id: `councilor-task-${t.id}`,
        date: parseDisplayDate(t.dueDate),
        title: t.title,
        type: 'task',
        committee: t.committee,
        time: '11:59 PM',
        priority: t.priority,
        description: t.description,
      });
    });

  return events.sort((a, b) => a.date.localeCompare(b.date));
}

export function getCouncilWideCalendarEvents(options?: {
  excludeTypes?: CalendarEventType[];
}): GovernanceCalendarEvent[] {
  const seen = new Set<string>();
  const events: GovernanceCalendarEvent[] = [];

  const add = (event: GovernanceCalendarEvent) => {
    if (seen.has(event.id)) return;
    seen.add(event.id);
    events.push(event);
  };

  GOVERNANCE_CALENDAR_EVENTS.forEach(add);

  COMMITTEE_TASKS
    .filter((t) => t.status !== 'Completed')
    .forEach((t) => {
      add({
        id: `council-task-${t.id}`,
        date: parseDisplayDate(t.dueDate),
        title: t.title,
        type: 'task',
        committee: t.committee,
        time: '11:59 PM',
        priority: t.priority,
        description: t.description,
      });
    });

  PENDING_REPORTS.forEach((r) => {
    add({
      id: `council-report-${r.id}`,
      date: parseDisplayDate(r.dueDate),
      title: r.title,
      type: 'report',
      committee: r.committee,
      time: '11:59 PM',
      description: `Status: ${r.status}`,
    });
  });

  meetings.forEach((m, i) => {
    const isExecutive = m.title.toLowerCase().includes('executive');
    const isLegislative = m.title.toLowerCase().includes('legislative')
      || m.title.toLowerCase().includes('session');
    add({
      id: `council-meeting-${i}`,
      date: parseDisplayDate(m.date),
      title: m.title,
      type: isExecutive ? 'executive' : isLegislative ? 'legislative' : 'meeting',
      time: m.time,
      description: `Presiding: ${m.officer}`,
      location: 'USC Session Hall',
    });
  });

  upcomingDeadlines.forEach((d, i) => {
    const isReport = d.title.toLowerCase().includes('report');
    add({
      id: `council-deadline-${i}`,
      date: parseDisplayDate(d.date),
      title: d.title,
      type: isReport ? 'report' : 'deadline',
      committee: d.committee,
      time: '11:59 PM',
      priority: d.priority as TaskPriority,
    });
  });

  projects.forEach((p, i) => {
    add({
      id: `council-project-${i}`,
      date: parseDisplayDate(p.deadline),
      title: `${p.name} — Project Deadline`,
      type: 'deadline',
      committee: p.committee,
      time: '11:59 PM',
      description: p.remarks,
    });
  });

  COMMITTEES.forEach((c) => {
    if (c.upcomingDeadline) {
      add({
        id: `committee-key-${c.id}`,
        date: parseDisplayDate(c.upcomingDeadline),
        title: `${c.name} — Deliverable Due`,
        type: c.pendingReports > 0 ? 'report' : 'deadline',
        committee: c.name,
        time: '11:59 PM',
        description: `Chair: ${c.chair} • ${c.remarks ?? 'On track'}`,
      });
    }
  });

  COMMITTEES.forEach((c, i) => {
    const day = 11 + (i % 17);
    const iso = day <= 31 ? `2026-07-${String(day).padStart(2, '0')}` : `2026-08-${String(day - 31).padStart(2, '0')}`;
    add({
      id: `committee-session-${c.id}`,
      date: iso,
      title: `${c.name} — Regular Meeting`,
      type: 'meeting',
      time: `${9 + (i % 4)}:00 AM – ${10 + (i % 4)}:30 AM`,
      committee: c.name,
      description: `Chair: ${c.chair} • ${c.memberCount} members`,
      location: i % 3 === 0 ? 'USC Board Room' : i % 3 === 1 ? 'Conference Room A' : 'Conference Room B',
    });
  });

  const exclude = new Set(options?.excludeTypes ?? []);
  return events
    .filter((e) => !exclude.has(e.type))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getEventsForDate(events: GovernanceCalendarEvent[], iso: string) {
  return events.filter((e) => e.date === iso);
}

export function getEventsInMonth(events: GovernanceCalendarEvent[], year: number, month: number) {
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}`;
  return events.filter((e) => e.date.startsWith(prefix));
}
