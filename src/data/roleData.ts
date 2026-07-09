// ─── Chairperson Data ───────────────────────────────────────────────

export const chairpersonStats = [
  { label: 'Total Active Projects', value: 12, color: 'bg-blue-50 text-blue-700' },
  { label: 'Pending Resolutions', value: 4, color: 'bg-amber-50 text-amber-700' },
  { label: 'Upcoming Meetings', value: 5, color: 'bg-purple-50 text-purple-700' },
  { label: 'Pending Committee Reports', value: 3, color: 'bg-emerald-50 text-emerald-700' },
  { label: 'Recent Announcements', value: 7, color: 'bg-navy-50 text-navy-700' },
  { label: 'System Notifications', value: 11, color: 'bg-red-50 text-red-700' },
];

export const pendingApprovals = [
  { title: 'Q2 Information Committee Report', type: 'Committee Report', submittedBy: 'Hon. James Remegio', date: 'Jul 7, 2026', priority: 'High' },
  { title: 'USC Week 2026 Budget Proposal', type: 'Document', submittedBy: 'Hon. Kurt Andrei Lozada', date: 'Jul 6, 2026', priority: 'High' },
  { title: 'Media Committee Q2 Report', type: 'Committee Report', submittedBy: 'Hon. Kim Ashley Galfo', date: 'Jul 5, 2026', priority: 'Medium' },
  { title: 'Grievance Case Resolution Draft', type: 'Document', submittedBy: 'Hon. Meriel Faith Dumapit', date: 'Jul 4, 2026', priority: 'Medium' },
  { title: 'External Affairs Partnership MOA', type: 'Document', submittedBy: 'Hon. Adriane Legislador', date: 'Jul 3, 2026', priority: 'Low' },
];

export const chairAnnouncements = [
  { title: 'GOMS Pilot Implementation Approved for Evaluation', date: 'Jul 8, 2026', type: 'Executive' },
  { title: 'Regular Legislative Session – Jul 12, 2026', date: 'Jul 7, 2026', type: 'Meeting' },
  { title: 'Q3 Committee Report Deadline Reminder', date: 'Jul 5, 2026', type: 'Deadline' },
];

export const committeeOverview = [
  { name: 'Information Committee', chair: 'Hon. James Remegio', members: 8, status: 'Active', progress: 78, projects: 3 },
  { name: 'Media Committee', chair: 'Hon. Kim Ashley Galfo', members: 6, status: 'Active', progress: 65, projects: 2 },
  { name: 'Rules and Development', chair: 'Hon. Kurt Andrei Lozada', members: 7, status: 'Active', progress: 92, projects: 4 },
  { name: 'External Affairs', chair: 'Hon. Adriane Legislador', members: 5, status: 'Active', progress: 55, projects: 2 },
  { name: 'Grievance Committee', chair: 'Hon. Meriel Faith Dumapit', members: 4, status: 'Active', progress: 40, projects: 2 },
  { name: 'Emergency and Response', chair: 'Hon. Jeb Hombrebueno', members: 6, status: 'Active', progress: 88, projects: 1 },
];

export const legislativeItems = {
  bills: [
    { no: 'Bill No. 15', title: 'Student Welfare Enhancement Act', status: 'Under Deliberation', author: 'Hon. James Remegio' },
    { no: 'Bill No. 14', title: 'Campus Sustainability Initiative', status: 'Returned', author: 'Hon. Jeb Hombrebueno' },
  ],
  resolutions: [
    { no: 'Res. No. 31', title: 'Authorizing Development of USC-GOMS', status: 'Under Deliberation', author: 'Hon. Rian Phillipe Jose Altavas' },
    { no: 'Res. No. 30', title: 'Budget Realignment for Q3 Activities', status: 'Approved', author: 'Hon. Kurt Andrei Lozada' },
    { no: 'Res. No. 29', title: 'Commendation – Academic Excellence Awardees', status: 'Approved', author: 'Hon. Adriane Legislador' },
  ],
  executiveOrders: [
    { no: 'EO No. 05', title: 'Interim Guidelines for GOMS Pilot', status: 'Active', date: 'Jul 1, 2026' },
    { no: 'EO No. 04', title: 'USC Week 2026 Organizational Structure', status: 'Active', date: 'Jun 15, 2026' },
  ],
};

export const chairAnalytics = {
  committeeProductivity: [
    { name: 'Rules & Dev', score: 92 },
    { name: 'Emergency', score: 88 },
    { name: 'Information', score: 78 },
    { name: 'Media', score: 65 },
    { name: 'External', score: 55 },
    { name: 'Grievance', score: 40 },
  ],
  projectCompletion: 72,
  meetingAttendance: 87,
  submissionCompliance: 81,
  monthlyTrend: [
    { month: 'Jan', projects: 45, meetings: 80, reports: 60 },
    { month: 'Feb', projects: 50, meetings: 82, reports: 65 },
    { month: 'Mar', projects: 55, meetings: 85, reports: 70 },
    { month: 'Apr', projects: 62, meetings: 84, reports: 72 },
    { month: 'May', projects: 68, meetings: 86, reports: 78 },
    { month: 'Jun', projects: 72, meetings: 87, reports: 80 },
    { month: 'Jul', projects: 72, meetings: 87, reports: 81 },
  ],
};

export const delayedProjects = [
  { name: 'External Partnership MOA', committee: 'External Affairs', head: 'Hon. Adriane Legislador', progress: 40, deadline: 'Jun 30, 2026', daysOverdue: 9 },
  { name: 'Grievance Portal Phase 2', committee: 'Grievance Committee', head: 'Hon. Meriel Faith Dumapit', progress: 25, deadline: 'Jul 5, 2026', daysOverdue: 4 },
];

// ─── Committee Chair Data ───────────────────────────────────────────

export const committeeChairStats = [
  { label: 'Assigned Projects', value: 3, color: 'bg-blue-50 text-blue-700' },
  { label: 'Pending Tasks', value: 8, color: 'bg-amber-50 text-amber-700' },
  { label: 'Upcoming Deadlines', value: 4, color: 'bg-red-50 text-red-700' },
  { label: 'Team Members', value: 8, color: 'bg-emerald-50 text-emerald-700' },
  { label: 'Submitted Reports', value: 2, color: 'bg-navy-50 text-navy-700' },
];

export const kanbanTasks = {
  todo: [
    { id: 1, title: 'Coordinate campus-wide announcement', assignee: 'Hon. Daron Matthew Parreño', due: 'Jul 22, 2026', priority: 'Medium' },
    { id: 2, title: 'Draft Q3 committee report outline', assignee: 'Hon. Kyle Mekah Ann Dela Peña', due: 'Jul 20, 2026', priority: 'High' },
    { id: 3, title: 'Compile event feedback forms', assignee: 'Hon. Justine Panes', due: 'Jul 25, 2026', priority: 'Low' },
  ],
  ongoing: [
    { id: 4, title: 'Prepare USC Week promotional materials', assignee: 'Hon. James Remegio', due: 'Jul 12, 2026', priority: 'High' },
    { id: 5, title: 'Update student information bulletin', assignee: 'Hon. Kyle Mekah Ann Dela Peña', due: 'Jul 18, 2026', priority: 'Medium' },
    { id: 6, title: 'Design event signage and banners', assignee: 'Hon. Martini Dirk Amare Gayares', due: 'Jul 16, 2026', priority: 'Medium' },
  ],
  review: [
    { id: 7, title: 'USC Week social media content plan', assignee: 'Hon. Daron Matthew Parreño', due: 'Jul 10, 2026', priority: 'High' },
    { id: 8, title: 'Campus partner coordination letter', assignee: 'Hon. Justine Panes', due: 'Jul 9, 2026', priority: 'Medium' },
  ],
  completed: [
    { id: 9, title: 'USC Week theme finalization', assignee: 'Hon. James Remegio', due: 'Jun 10, 2026', priority: 'High' },
    { id: 10, title: 'Q1 committee report submission', assignee: 'Hon. Kyle Mekah Ann Dela Peña', due: 'Mar 30, 2026', priority: 'High' },
    { id: 11, title: 'Committee orientation session', assignee: 'All Members', due: 'Aug 25, 2025', priority: 'Medium' },
  ],
};

export const chairProjects = [
  { name: 'USC Week 2026', progress: 72, deadline: 'Jul 30, 2026', members: ['Hon. James Remegio', 'Hon. Kyle Mekah Ann Dela Peña', 'Hon. Daron Matthew Parreño'], deliverables: 5, completed: 3 },
  { name: 'Student Info Bulletin Revamp', progress: 45, deadline: 'Aug 10, 2026', members: ['Hon. Kyle Mekah Ann Dela Peña', 'Hon. Justine Panes'], deliverables: 3, completed: 1 },
  { name: 'Campus Awareness Campaign', progress: 30, deadline: 'Aug 20, 2026', members: ['Hon. Daron Matthew Parreño', 'Hon. Martini Dirk Amare Gayares'], deliverables: 4, completed: 1 },
];

export const committeeMembers = [
  { name: 'Hon. James Remegio', role: 'Chairperson', attendance: 95, tasks: 4, completed: 3, workload: 85 },
  { name: 'Hon. Kyle Mekah Ann Dela Peña', role: 'Member', attendance: 90, tasks: 3, completed: 2, workload: 70 },
  { name: 'Hon. Daron Matthew Parreño', role: 'Member', attendance: 88, tasks: 3, completed: 1, workload: 65 },
  { name: 'Hon. Martini Dirk Amare Gayares', role: 'Member', attendance: 92, tasks: 2, completed: 1, workload: 55 },
  { name: 'Hon. Justine Panes', role: 'Member', attendance: 85, tasks: 2, completed: 1, workload: 50 },
  { name: 'Hon. Reaven Blair Siasat', role: 'Member', attendance: 80, tasks: 2, completed: 2, workload: 45 },
  { name: 'Hon. Riena Mae Tabing', role: 'Member', attendance: 78, tasks: 1, completed: 0, workload: 30 },
  { name: 'Hon. Ada Tamia Misplacido', role: 'Member', attendance: 82, tasks: 1, completed: 1, workload: 35 },
];

export const chairNotifications = [
  { message: 'Q2 Committee Report awaiting Chairperson approval', time: '1 hour ago', type: 'approval', read: false },
  { message: 'USC Week promotional materials due in 3 days', time: '3 hours ago', type: 'deadline', read: false },
  { message: 'New task assigned to Hon. Daron Matthew Parreño', time: 'Yesterday', type: 'assignment', read: true },
  { message: 'Committee meeting scheduled for Jul 15', time: 'Yesterday', type: 'meeting', read: true },
  { message: 'Hon. Kyle Mekah Ann Dela Peña submitted bulletin draft for review', time: '2 days ago', type: 'submission', read: true },
];

// ─── Committee Member Data ──────────────────────────────────────────

export const memberStats = [
  { label: 'My Tasks', value: 3, color: 'bg-blue-50 text-blue-700' },
  { label: 'Upcoming Deadlines', value: 2, color: 'bg-red-50 text-red-700' },
  { label: 'Assigned Projects', value: 2, color: 'bg-emerald-50 text-emerald-700' },
  { label: 'Recent Notifications', value: 5, color: 'bg-amber-50 text-amber-700' },
];

export const memberAssignments = [
  { task: 'Update student information bulletin', assignedBy: 'Hon. James Remegio', due: 'Jul 18, 2026', status: 'In Progress', priority: 'Medium' },
  { task: 'Draft Q3 committee report outline', assignedBy: 'Hon. James Remegio', due: 'Jul 20, 2026', status: 'Pending', priority: 'High' },
  { task: 'Compile event feedback forms', assignedBy: 'Hon. James Remegio', due: 'Jul 25, 2026', status: 'Pending', priority: 'Low' },
  { task: 'Review USC Week content drafts', assignedBy: 'Hon. Daron Matthew Parreño', due: 'Jul 14, 2026', status: 'Completed', priority: 'Medium' },
  { task: 'Prepare campus partner contact list', assignedBy: 'Hon. James Remegio', due: 'Jul 22, 2026', status: 'Pending', priority: 'Low' },
];

export const memberProjects = [
  { name: 'USC Week 2026', personalProgress: 60, committeeProgress: 72, tasks: 3, completed: 1 },
  { name: 'Student Info Bulletin Revamp', personalProgress: 40, committeeProgress: 45, tasks: 2, completed: 1 },
];

export const memberCalendar = [
  { date: 'Jul 12', title: 'Regular Legislative Session', type: 'meeting', time: '2:00 PM' },
  { date: 'Jul 15', title: 'Information Committee Meeting', type: 'meeting', time: '10:00 AM' },
  { date: 'Jul 18', title: 'Bulletin Update Due', type: 'deadline', time: '11:59 PM' },
  { date: 'Jul 20', title: 'Q3 Report Outline Due', type: 'deadline', time: '11:59 PM' },
  { date: 'Jul 22', title: 'Partner Contact List Due', type: 'deadline', time: '11:59 PM' },
];

export const memberAnnouncements = {
  committee: [
    { title: 'USC Week planning meeting moved to Jul 15', date: 'Jul 7, 2026', author: 'Hon. James Remegio' },
    { title: 'Please submit draft bulletin content by Jul 16', date: 'Jul 5, 2026', author: 'Hon. James Remegio' },
    { title: 'Q3 report guidelines posted in repository', date: 'Jul 3, 2026', author: 'Hon. James Remegio' },
  ],
  usc: [
    { title: 'Resolution No. 31 – GOMS Pilot Implementation', date: 'Jul 8, 2026', author: 'Office of the Chairperson' },
    { title: 'Regular Session – Jul 12, 2026 Agenda Published', date: 'Jul 7, 2026', author: 'Secretariat' },
    { title: 'Q3 Committee Report Deadline: Jul 20, 2026', date: 'Jul 5, 2026', author: 'Office of the Chairperson' },
  ],
};

export const memberNotifications = [
  { message: 'New task assigned: Draft Q3 committee report outline', time: '2 hours ago', type: 'assignment', read: false },
  { message: 'Deadline reminder: Bulletin update due Jul 18', time: '5 hours ago', type: 'deadline', read: false },
  { message: 'Information Committee meeting on Jul 15', time: 'Yesterday', type: 'meeting', read: true },
  { message: 'Hon. James Remegio commented on your bulletin draft', time: 'Yesterday', type: 'comment', read: true },
  { message: 'USC Week 2026 task marked as completed by team', time: '2 days ago', type: 'update', read: true },
];

export const memberFiles = [
  { name: 'Q3 Report Template', type: 'Template', date: 'Jul 3, 2026' },
  { name: 'USC Week 2026 Planning Document', type: 'Committee File', date: 'Jun 15, 2026' },
  { name: 'Bulletin Content Guidelines', type: 'Memorandum', date: 'May 20, 2026' },
  { name: 'Information Committee Masterlist', type: 'Committee File', date: 'Aug 25, 2025' },
];
