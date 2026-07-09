import { PageHeader } from '../ui/PageHeader';
import { GovernanceCalendar } from './GovernanceCalendar';
import {
  getCouncilWideCalendarEvents,
  CALENDAR_EVENT_STYLES,
  type CalendarEventType,
} from '../../data/governanceCalendar';

const ALL_EVENT_TYPES = Object.keys(CALENDAR_EVENT_STYLES) as CalendarEventType[];

interface CouncilWideCalendarViewProps {
  pageTitle?: string;
  pageDescription?: string;
  calendarTitle?: string;
  calendarSubtitle?: string;
  /** Event types to hide from this calendar view */
  excludeTypes?: CalendarEventType[];
}

export function CouncilWideCalendarView({
  pageTitle = 'Council Calendar',
  pageDescription = 'Council-wide schedule across all 20 standing committees — meetings, legislative sessions, deadlines, tasks, and committee reports.',
  calendarTitle = 'USC Council Calendar',
  calendarSubtitle = 'Full governance schedule — filter by event type to focus your view.',
  excludeTypes,
}: CouncilWideCalendarViewProps) {
  const events = getCouncilWideCalendarEvents({ excludeTypes });
  const eventTypes = ALL_EVENT_TYPES.filter((t) => !excludeTypes?.includes(t));

  return (
    <div>
      <PageHeader title={pageTitle} description={pageDescription} />
      <GovernanceCalendar
        events={events}
        title={calendarTitle}
        subtitle={calendarSubtitle}
        eventTypes={eventTypes}
      />
    </div>
  );
}
