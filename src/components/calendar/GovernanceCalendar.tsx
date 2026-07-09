import { useMemo, useState } from 'react';
import {
  ChevronLeft, ChevronRight, CalendarDays, Clock, MapPin,
  X, Sparkles,
} from 'lucide-react';
import {
  type CalendarEventType,
  type GovernanceCalendarEvent,
  CALENDAR_EVENT_STYLES,
  CALENDAR_TODAY,
  formatDisplayDate,
  getEventsForDate,
  getEventsInMonth,
  toIsoDate,
} from '../../data/governanceCalendar';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const ALL_TYPES = Object.keys(CALENDAR_EVENT_STYLES) as CalendarEventType[];

interface GovernanceCalendarProps {
  events: GovernanceCalendarEvent[];
  title?: string;
  subtitle?: string;
  initialMonth?: Date;
  /** Event types shown in filters and stats; defaults to all types present in styles */
  eventTypes?: CalendarEventType[];
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();
}

function EventPill({ event, compact }: { event: GovernanceCalendarEvent; compact?: boolean }) {
  const style = CALENDAR_EVENT_STYLES[event.type];
  return (
    <div
      className={`flex items-start gap-2 rounded-lg border ${style.border} ${style.bg} ${compact ? 'p-2' : 'p-3'}`}
    >
      <div className={`w-1 self-stretch rounded-full bg-gradient-to-b ${style.gradient} shrink-0`} />
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-0.5">
          <span className={`text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded ${style.pill}`}>
            {style.label}
          </span>
          {event.priority && (
            <span className="text-[10px] font-medium text-gray-500">{event.priority}</span>
          )}
        </div>
        <p className={`font-medium text-navy-900 ${compact ? 'text-xs' : 'text-sm'}`}>{event.title}</p>
        {!compact && (
          <div className="mt-1.5 space-y-0.5">
            {event.time && (
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />{event.time}
              </p>
            )}
            {event.committee && (
              <p className="text-xs text-gray-500">{event.committee}</p>
            )}
            {event.location && (
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <MapPin className="w-3 h-3" />{event.location}
              </p>
            )}
            {event.description && (
              <p className="text-xs text-gray-400 mt-1">{event.description}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function GovernanceCalendar({
  events,
  title = 'Governance Calendar',
  subtitle = 'Legislative sessions, committee meetings, deadlines, and reports',
  initialMonth = CALENDAR_TODAY,
  eventTypes = ALL_TYPES,
}: GovernanceCalendarProps) {
  const [viewDate, setViewDate] = useState(
    () => new Date(initialMonth.getFullYear(), initialMonth.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(CALENDAR_TODAY);
  const [activeFilters, setActiveFilters] = useState<Set<CalendarEventType>>(() => new Set(eventTypes));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const filteredEvents = useMemo(
    () => events.filter((e) => activeFilters.has(e.type)),
    [events, activeFilters],
  );

  const monthEvents = useMemo(
    () => getEventsInMonth(filteredEvents, year, month),
    [filteredEvents, year, month],
  );

  const eventsByDate = useMemo(() => {
    const map = new Map<string, GovernanceCalendarEvent[]>();
    for (const event of monthEvents) {
      const list = map.get(event.date) ?? [];
      list.push(event);
      map.set(event.date, list);
    }
    return map;
  }, [monthEvents]);

  const selectedIso = selectedDate ? toIsoDate(selectedDate) : null;
  const selectedEvents = selectedIso ? getEventsForDate(filteredEvents, selectedIso) : [];

  const upcoming = useMemo(() => {
    const todayIso = toIsoDate(CALENDAR_TODAY);
    return [...filteredEvents]
      .filter((e) => e.date >= todayIso)
      .sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? '').localeCompare(b.time ?? ''))
      .slice(0, 6);
  }, [filteredEvents]);

  const typeCounts = useMemo(() => {
    const counts = {} as Record<CalendarEventType, number>;
    for (const t of eventTypes) counts[t] = 0;
    for (const e of monthEvents) {
      if (eventTypes.includes(e.type)) counts[e.type]++;
    }
    return counts;
  }, [monthEvents, eventTypes]);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells: { day: number; iso: string; inMonth: boolean }[] = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    const d = daysInPrevMonth - i;
    const prev = new Date(year, month - 1, d);
    cells.push({ day: d, iso: toIsoDate(prev), inMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const cur = new Date(year, month, d);
    cells.push({ day: d, iso: toIsoDate(cur), inMonth: true });
  }
  const trailing = (7 - (cells.length % 7)) % 7;
  for (let d = 1; d <= trailing; d++) {
    const next = new Date(year, month + 1, d);
    cells.push({ day: d, iso: toIsoDate(next), inMonth: false });
  }

  const toggleFilter = (type: CalendarEventType) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(type)) {
        if (next.size === 1) return prev;
        next.delete(type);
      } else {
        next.add(type);
      }
      return next;
    });
  };

  const goToday = () => {
    setViewDate(new Date(CALENDAR_TODAY.getFullYear(), CALENDAR_TODAY.getMonth(), 1));
    setSelectedDate(CALENDAR_TODAY);
  };

  return (
    <div className="space-y-6">
      {/* Header strip */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 p-6 text-white shadow-lg">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl" />
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              USC-GOMS
            </div>
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="text-navy-200 text-sm mt-1">{subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {eventTypes.map((type) => {
              const style = CALENDAR_EVENT_STYLES[type];
              const active = activeFilters.has(type);
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => toggleFilter(type)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    active
                      ? 'bg-white/15 text-white ring-1 ring-white/30'
                      : 'bg-white/5 text-navy-300 opacity-50'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                  {style.label}
                  <span className="text-white/60">({typeCounts[type]})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid xl:grid-cols-3 gap-6">
        {/* Calendar grid */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gray-50/80">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-navy-800 rounded-xl text-white">
                <CalendarDays className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-navy-900">
                  {MONTH_NAMES[month]} {year}
                </h3>
                <p className="text-xs text-gray-500">{monthEvents.length} events this month</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={goToday}
                className="px-3 py-1.5 text-xs font-semibold text-navy-700 bg-white border border-gray-200 rounded-lg hover:bg-navy-50 mr-2"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setViewDate(new Date(year, month - 1, 1))}
                className="p-2 rounded-lg hover:bg-white border border-transparent hover:border-gray-200 text-navy-700"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setViewDate(new Date(year, month + 1, 1))}
                className="p-2 rounded-lg hover:bg-white border border-transparent hover:border-gray-200 text-navy-700"
                aria-label="Next month"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-4">
            <div className="grid grid-cols-7 mb-1">
              {WEEKDAYS.map((d) => (
                <div key={d} className="text-center text-[11px] font-bold text-navy-500 uppercase tracking-wider py-2">
                  {d}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {cells.map(({ day, iso, inMonth }) => {
                const dayEvents = eventsByDate.get(iso) ?? [];
                const cellDate = new Date(iso + 'T12:00:00');
                const isToday = sameDay(cellDate, CALENDAR_TODAY);
                const isSelected = selectedDate && sameDay(cellDate, selectedDate);
                const isWeekend = cellDate.getDay() === 0 || cellDate.getDay() === 6;

                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => {
                      setSelectedDate(cellDate);
                      if (!inMonth) {
                        setViewDate(new Date(cellDate.getFullYear(), cellDate.getMonth(), 1));
                      }
                    }}
                    className={`
                      relative min-h-[72px] sm:min-h-[88px] p-1.5 sm:p-2 rounded-xl text-left transition-all
                      ${inMonth ? '' : 'opacity-35'}
                      ${isSelected ? 'ring-2 ring-navy-500 ring-offset-1 bg-navy-50 z-10' : 'hover:bg-gray-50'}
                      ${isToday && !isSelected ? 'bg-navy-800 text-white hover:bg-navy-700' : ''}
                      ${isWeekend && inMonth && !isToday && !isSelected ? 'bg-gray-50/60' : ''}
                    `}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 text-sm font-semibold rounded-full ${
                        isToday
                          ? isSelected
                            ? 'bg-gold-500 text-navy-900'
                            : 'bg-gold-500 text-navy-900'
                          : isSelected
                            ? 'text-navy-900'
                            : inMonth
                              ? 'text-navy-800'
                              : 'text-gray-400'
                      }`}
                    >
                      {day}
                    </span>

                    {dayEvents.length > 0 && (
                      <div className="mt-1 space-y-0.5 hidden sm:block">
                        {dayEvents.slice(0, 2).map((ev) => (
                          <div
                            key={ev.id}
                            className={`text-[9px] leading-tight font-medium truncate px-1 py-0.5 rounded ${CALENDAR_EVENT_STYLES[ev.type].bg} ${CALENDAR_EVENT_STYLES[ev.type].text} border ${CALENDAR_EVENT_STYLES[ev.type].border}`}
                          >
                            {ev.title}
                          </div>
                        ))}
                        {dayEvents.length > 2 && (
                          <div className="text-[9px] text-gray-400 font-medium px-1">
                            +{dayEvents.length - 2} more
                          </div>
                        )}
                      </div>
                    )}

                    {/* Mobile: colored dots */}
                    {dayEvents.length > 0 && (
                      <div className="flex flex-wrap gap-0.5 mt-1 sm:hidden justify-center">
                        {dayEvents.slice(0, 4).map((ev) => (
                          <span key={ev.id} className={`w-1.5 h-1.5 rounded-full ${CALENDAR_EVENT_STYLES[ev.type].dot}`} />
                        ))}
                      </div>
                    )}

                    {dayEvents.length > 0 && inMonth && (
                      <span
                        className={`absolute top-1 right-1 w-4 h-4 text-[9px] font-bold rounded-full flex items-center justify-center ${
                          isToday ? 'bg-white/20 text-white' : 'bg-navy-100 text-navy-700'
                        }`}
                      >
                        {dayEvents.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/50 flex flex-wrap gap-x-4 gap-y-2">
            {eventTypes.filter((t) => activeFilters.has(t)).map((type) => {
              const style = CALENDAR_EVENT_STYLES[type];
              return (
                <div key={type} className="flex items-center gap-1.5 text-[11px] text-gray-600">
                  <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
                  {style.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* Side panel */}
        <div className="space-y-4">
          {/* Selected day */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gold-600 uppercase tracking-wider">Selected Day</p>
                <h3 className="text-base font-bold text-navy-900">
                  {selectedDate ? formatDisplayDate(toIsoDate(selectedDate)) : 'Pick a date'}
                </h3>
              </div>
              {selectedDate && !sameDay(selectedDate, CALENDAR_TODAY) && (
                <button
                  type="button"
                  onClick={() => setSelectedDate(null)}
                  className="p-1.5 text-gray-400 hover:text-navy-700 rounded-lg hover:bg-gray-100"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="p-4 space-y-2 max-h-[320px] overflow-y-auto">
              {selectedEvents.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">No events on this day</p>
              ) : (
                selectedEvents.map((ev) => <EventPill key={ev.id} event={ev} />)
              )}
            </div>
          </div>

          {/* Upcoming */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <p className="text-xs font-semibold text-navy-500 uppercase tracking-wider">Coming Up</p>
              <h3 className="text-base font-bold text-navy-900">Next on your schedule</h3>
            </div>
            <div className="p-4 space-y-2">
              {upcoming.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-4">No upcoming events</p>
              ) : (
                upcoming.map((ev) => {
                  const style = CALENDAR_EVENT_STYLES[ev.type];
                  const [, m, d] = ev.date.split('-');
                  const monthShort = MONTH_NAMES[Number(m) - 1].slice(0, 3);
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => {
                        const date = new Date(ev.date + 'T12:00:00');
                        setSelectedDate(date);
                        setViewDate(new Date(date.getFullYear(), date.getMonth(), 1));
                      }}
                      className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors text-left group"
                    >
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${style.gradient} text-white flex flex-col items-center justify-center shrink-0 shadow-sm`}>
                        <span className="text-[9px] font-bold uppercase opacity-90">{monthShort}</span>
                        <span className="text-sm font-bold leading-none">{Number(d)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-navy-900 truncate group-hover:text-navy-700">{ev.title}</p>
                        <p className="text-xs text-gray-500">{ev.time ?? 'All day'}</p>
                      </div>
                      <span className={`w-2 h-2 rounded-full ${style.dot} shrink-0`} />
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-3">
            {eventTypes.slice(0, 4).map((type) => {
              const style = CALENDAR_EVENT_STYLES[type];
              const label = style.label.replace('Committee ', '').replace('Assigned ', '');
              return (
                <div
                  key={type}
                  className={`rounded-xl border ${style.border} ${style.bg} p-3`}
                >
                  <div className={`text-2xl font-bold ${style.text}`}>{typeCounts[type]}</div>
                  <div className="text-xs font-medium text-gray-600">{label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
