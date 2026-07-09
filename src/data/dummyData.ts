export const dashboardStats = [
  { label: 'Pending Tasks', value: 24, icon: 'clipboard', color: 'bg-amber-50 text-amber-700' },
  { label: 'Ongoing Projects', value: 12, icon: 'folder', color: 'bg-blue-50 text-blue-700' },
  { label: 'Upcoming Meetings', value: 5, icon: 'calendar', color: 'bg-purple-50 text-purple-700' },
  { label: 'Filed Resolutions', value: 31, icon: 'file-text', color: 'bg-navy-50 text-navy-700' },
  { label: 'Committee Reports', value: 18, icon: 'bar-chart', color: 'bg-emerald-50 text-emerald-700' },
  { label: 'Documents Archived', value: 247, icon: 'archive', color: 'bg-gray-50 text-gray-700' },
];

export const recentActivity = [
  { action: 'Resolution No. 31 filed', user: 'Hon. Rian Phillipe Jose Altavas', time: '2 hours ago', type: 'legislative' },
  { action: 'Minutes uploaded for Regular Session', user: 'Hon. Shalene Margaret Joy Cachuela', time: '5 hours ago', type: 'meeting' },
  { action: 'Project status updated: USC Week 2026', user: 'Hon. James Remegio', time: 'Yesterday', type: 'project' },
  { action: 'Committee report submitted', user: 'Information Committee', time: 'Yesterday', type: 'report' },
  { action: 'Document archived: Turnover 2025-2026', user: 'System Admin', time: '2 days ago', type: 'archive' },
  { action: 'Meeting agenda published', user: 'Hon. Kurt Andrei Lozada', time: '3 days ago', type: 'meeting' },
];

export const committeeProgress = [
  { name: 'Information Committee', progress: 78, tasks: 12, completed: 9 },
  { name: 'Media Committee', progress: 65, tasks: 8, completed: 5 },
  { name: 'Rules and Development', progress: 92, tasks: 15, completed: 14 },
  { name: 'External Affairs', progress: 55, tasks: 10, completed: 5 },
  { name: 'Grievance Committee', progress: 40, tasks: 6, completed: 2 },
  { name: 'Emergency and Response', progress: 88, tasks: 7, completed: 6 },
];

export const upcomingDeadlines = [
  { title: 'USC Week 2026 Final Report', date: 'Jul 15, 2026', committee: 'Information Committee', priority: 'High' },
  { title: 'Q3 Committee Reports', date: 'Jul 20, 2026', committee: 'All Committees', priority: 'High' },
  { title: 'Budget Review Submission', date: 'Jul 25, 2026', committee: 'Rules and Development', priority: 'Medium' },
  { title: 'Media Kit Turnover', date: 'Aug 1, 2026', committee: 'Media Committee', priority: 'Medium' },
  { title: 'Grievance Case Summary', date: 'Aug 5, 2026', committee: 'Grievance Committee', priority: 'Low' },
];

export const governanceChart = [
  { month: 'Jan', value: 45 },
  { month: 'Feb', value: 52 },
  { month: 'Mar', value: 58 },
  { month: 'Apr', value: 65 },
  { month: 'May', value: 72 },
  { month: 'Jun', value: 78 },
  { month: 'Jul', value: 82 },
];

export const projects = [
  { name: 'USC Week 2026', committee: 'Information Committee', head: 'Hon. James Remegio', status: 'Ongoing', progress: 72, deadline: 'Jul 30, 2026', remarks: 'On track for opening ceremonies' },
  { name: 'GOMS Pilot Implementation', committee: 'Rules and Development', head: 'Hon. Kurt Andrei Lozada', status: 'Planning', progress: 35, deadline: 'Aug 15, 2026', remarks: 'Resolution pending approval' },
  { name: 'Student Grievance Portal', committee: 'Grievance Committee', head: 'Hon. Meriel Faith Dumapit', status: 'Ongoing', progress: 58, deadline: 'Aug 20, 2026', remarks: 'UI mockup in review' },
  { name: 'Annual Turnover Documentation', committee: 'Secretariat', head: 'Hon. Shalene Margaret Joy Cachuela', status: 'Ongoing', progress: 85, deadline: 'Jul 10, 2026', remarks: 'Final checklist in progress' },
  { name: 'External Partnership MOA', committee: 'External Affairs', head: 'Hon. Adriane Legislador', status: 'Delayed', progress: 40, deadline: 'Jun 30, 2026', remarks: 'Awaiting partner signature' },
  { name: 'Emergency Response Drill', committee: 'Emergency and Response', head: 'Hon. Jeb Hombrebueno', status: 'Completed', progress: 100, deadline: 'Jun 15, 2026', remarks: 'Successfully conducted' },
  { name: 'USC Branding Refresh', committee: 'Media Committee', head: 'Hon. Kim Ashley Galfo', status: 'Ongoing', progress: 60, deadline: 'Aug 1, 2026', remarks: 'Logo variants under review' },
  { name: 'Legislative Archive Digitization', committee: 'Rules and Development', head: 'Hon. Kurt Andrei Lozada', status: 'Planning', progress: 20, deadline: 'Sep 30, 2026', remarks: 'Phase 1 scoping complete' },
];

export const committees = [
  {
    name: 'Information Committee',
    chair: 'Hon. James Remegio',
    members: 8,
    tasks: [
      { title: 'Prepare USC Week promotional materials', assignee: 'Hon. James Remegio', due: 'Jul 12, 2026', priority: 'High', status: 'In Progress' },
      { title: 'Update student information bulletin', assignee: 'Hon. Kyle Mekah Ann Dela Peña', due: 'Jul 18, 2026', priority: 'Medium', status: 'Pending' },
      { title: 'Coordinate campus-wide announcement', assignee: 'Hon. Daron Matthew Parreño', due: 'Jul 22, 2026', priority: 'Medium', status: 'Pending' },
    ],
    workload: 78,
  },
  {
    name: 'Media Committee',
    chair: 'Hon. Kim Ashley Galfo',
    members: 6,
    tasks: [
      { title: 'Design official USC social media templates', assignee: 'Hon. Kim Ashley Galfo', due: 'Jul 14, 2026', priority: 'High', status: 'In Progress' },
      { title: 'Produce session coverage highlights', assignee: 'Hon. Martini Dirk Amare Gayares', due: 'Jul 16, 2026', priority: 'Medium', status: 'In Progress' },
      { title: 'Archive photo documentation Q2', assignee: 'Hon. Reaven Blair Siasat', due: 'Jul 25, 2026', priority: 'Low', status: 'Pending' },
    ],
    workload: 65,
  },
  {
    name: 'Rules and Development Committee',
    chair: 'Hon. Kurt Andrei Lozada',
    members: 7,
    tasks: [
      { title: 'Draft GOMS pilot implementation guidelines', assignee: 'Hon. Kurt Andrei Lozada', due: 'Jul 10, 2026', priority: 'High', status: 'In Progress' },
      { title: 'Review standing rules amendments', assignee: 'Hon. May Ann Calantas', due: 'Jul 20, 2026', priority: 'High', status: 'Pending' },
      { title: 'Prepare legislative calendar Q3', assignee: 'Hon. Beneil Christian Caperocho', due: 'Jul 28, 2026', priority: 'Medium', status: 'Pending' },
    ],
    workload: 92,
  },
  {
    name: 'External Affairs Committee',
    chair: 'Hon. Adriane Legislador',
    members: 5,
    tasks: [
      { title: 'Finalize NGO partnership MOA', assignee: 'Hon. Adriane Legislador', due: 'Jul 15, 2026', priority: 'High', status: 'Delayed' },
      { title: 'Coordinate inter-university council meeting', assignee: 'Hon. Riena Mae Tabing', due: 'Jul 30, 2026', priority: 'Medium', status: 'Pending' },
    ],
    workload: 55,
  },
  {
    name: 'Grievance Committee',
    chair: 'Hon. Meriel Faith Dumapit',
    members: 4,
    tasks: [
      { title: 'Review pending student grievance cases', assignee: 'Hon. Meriel Faith Dumapit', due: 'Jul 11, 2026', priority: 'High', status: 'In Progress' },
      { title: 'Submit quarterly grievance report', assignee: 'Hon. Justine Panes', due: 'Jul 20, 2026', priority: 'Medium', status: 'Pending' },
    ],
    workload: 40,
  },
  {
    name: 'Emergency and Response Committee',
    chair: 'Hon. Jeb Hombrebueno',
    members: 6,
    tasks: [
      { title: 'Update emergency contact directory', assignee: 'Hon. Jeb Hombrebueno', due: 'Jul 13, 2026', priority: 'High', status: 'Completed' },
      { title: 'Schedule Q3 disaster preparedness briefing', assignee: 'Hon. Ada Tamia Misplacido', due: 'Aug 5, 2026', priority: 'Medium', status: 'Pending' },
    ],
    workload: 88,
  },
];

export const documents = [
  { name: 'USC Resolution No. 31, Series of 2026', category: 'Resolutions', date: 'Jul 8, 2026', uploader: 'Hon. Rian Phillipe Jose Altavas', access: 'Council Members' },
  { name: 'USC Resolution No. 30 – Budget Realignment', category: 'Resolutions', date: 'Jul 1, 2026', uploader: 'Hon. Kurt Andrei Lozada', access: 'Council Members' },
  { name: 'Bill No. 15 – Student Welfare Enhancement', category: 'Bills', date: 'Jun 28, 2026', uploader: 'Hon. James Remegio', access: 'Council Members' },
  { name: 'Regular Session Minutes – June 2026', category: 'Minutes of Meetings', date: 'Jun 25, 2026', uploader: 'Hon. Shalene Margaret Joy Cachuela', access: 'Council Members' },
  { name: 'Special Session Minutes – May 2026', category: 'Minutes of Meetings', date: 'May 30, 2026', uploader: 'Hon. Shalene Margaret Joy Cachuela', access: 'Council Members' },
  { name: 'Memorandum – GOMS Pilot Guidelines', category: 'Memoranda', date: 'Jul 5, 2026', uploader: 'Hon. Kurt Andrei Lozada', access: 'Council Members' },
  { name: 'Q2 Information Committee Report', category: 'Committee Reports', date: 'Jun 30, 2026', uploader: 'Hon. James Remegio', access: 'Council Members' },
  { name: 'USC Official Theme Reference 2025-2026', category: 'Theme Reference Documents', date: 'Aug 1, 2025', uploader: 'Media Committee', access: 'All Members' },
  { name: 'USC Logo Package – Primary & Secondary', category: 'Branding Assets', date: 'Aug 15, 2025', uploader: 'Media Committee', access: 'All Members' },
  { name: 'Turnover Documents 2024-2025', category: 'Turnover Documents', date: 'Jun 1, 2026', uploader: 'System Admin', access: 'Officers Only' },
];

export const documentCategories = [
  'All Categories', 'Resolutions', 'Bills', 'Minutes of Meetings', 'Memoranda',
  'Committee Reports', 'Theme Reference Documents', 'Branding Assets', 'Turnover Documents',
];

export const meetings = [
  { title: 'Regular Legislative Session', date: 'Jul 12, 2026', time: '2:00 PM – 5:00 PM', officer: 'Hon. Rian Phillipe Jose Altavas', meetLink: 'meet.google.com/usc-regular-jul12', agendaStatus: 'Published', minutesStatus: 'Pending' },
  { title: 'Committee on Rules – Special Meeting', date: 'Jul 15, 2026', time: '10:00 AM – 12:00 PM', officer: 'Hon. Kurt Andrei Lozada', meetLink: 'meet.google.com/usc-rules-jul15', agendaStatus: 'Draft', minutesStatus: 'Not Started' },
  { title: 'Executive Committee Meeting', date: 'Jul 18, 2026', time: '3:00 PM – 4:30 PM', officer: 'Hon. Rian Phillipe Jose Altavas', meetLink: 'meet.google.com/usc-exec-jul18', agendaStatus: 'Not Started', minutesStatus: 'Not Started' },
  { title: 'Regular Legislative Session', date: 'Jul 26, 2026', time: '2:00 PM – 5:00 PM', officer: 'Hon. Rian Phillipe Jose Altavas', meetLink: 'meet.google.com/usc-regular-jul26', agendaStatus: 'Not Started', minutesStatus: 'Not Started' },
  { title: 'Emergency Session – Budget Matters', date: 'Jun 20, 2026', time: '4:00 PM – 6:00 PM', officer: 'Hon. Rian Phillipe Jose Altavas', meetLink: 'meet.google.com/usc-emergency-jun20', agendaStatus: 'Published', minutesStatus: 'Uploaded' },
];

export const legislativeMeasures = [
  { no: 'Res. No. 31', title: 'Authorizing Development of USC-GOMS', authors: 'Hon. Rian Phillipe Jose Altavas, Hon. Kurt Andrei Lozada', status: 'Under Deliberation', filed: 'Jul 8, 2026', action: 'Referred to Committee on Rules' },
  { no: 'Res. No. 30', title: 'Budget Realignment for Q3 Activities', authors: 'Hon. Kurt Andrei Lozada', status: 'Approved', filed: 'Jul 1, 2026', action: 'Approved on 2nd Reading' },
  { no: 'Bill No. 15', title: 'Student Welfare Enhancement Act', authors: 'Hon. James Remegio, Hon. Meriel Faith Dumapit', status: 'Under Deliberation', filed: 'Jun 28, 2026', action: 'Committee hearing scheduled' },
  { no: 'Res. No. 29', title: 'Commendation – Academic Excellence Awardees', authors: 'Hon. Adriane Legislador', status: 'Approved', filed: 'Jun 20, 2026', action: 'Approved unanimously' },
  { no: 'Bill No. 14', title: 'Campus Sustainability Initiative', authors: 'Hon. Jeb Hombrebueno', status: 'Returned', filed: 'Jun 15, 2026', action: 'Returned for revision' },
  { no: 'Res. No. 28', title: 'USC Week 2026 Theme Adoption', authors: 'Hon. James Remegio', status: 'Approved', filed: 'Jun 10, 2026', action: 'Approved on 1st Reading' },
  { no: 'Res. No. 27', title: 'Inter-University Council Representation', authors: 'Hon. Adriane Legislador', status: 'Filed', filed: 'Jun 5, 2026', action: 'Awaiting committee referral' },
  { no: 'Res. No. 20', title: 'Previous Administration Turnover Protocol', authors: 'Hon. Shalene Margaret Joy Cachuela', status: 'Archived', filed: 'Aug 2025', action: 'Superseded by new policy' },
];

export const calendarEvents = [
  { date: 'Jul 12', title: 'Regular Legislative Session', type: 'meeting', time: '2:00 PM' },
  { date: 'Jul 15', title: 'USC Week Final Report Due', type: 'deadline', time: '11:59 PM' },
  { date: 'Jul 15', title: 'Rules Committee Special Meeting', type: 'meeting', time: '10:00 AM' },
  { date: 'Jul 18', title: 'Executive Committee Meeting', type: 'meeting', time: '3:00 PM' },
  { date: 'Jul 20', title: 'Q3 Committee Reports Due', type: 'deadline', time: '11:59 PM' },
  { date: 'Jul 26', title: 'Regular Legislative Session', type: 'meeting', time: '2:00 PM' },
];

export const notifications = [
  { message: 'Resolution No. 31 referred to Committee on Rules', time: '2 hours ago', read: false },
  { message: 'Meeting agenda for Jul 12 session published', time: '5 hours ago', read: false },
  { message: 'Task deadline reminder: USC Week Final Report', time: 'Yesterday', read: true },
  { message: 'New document uploaded: Q2 Committee Report', time: 'Yesterday', read: true },
  { message: 'Minutes for Emergency Session uploaded', time: '2 days ago', read: true },
  { message: 'GOMS pilot evaluation schedule posted', time: '3 days ago', read: true },
];

export const mediaAssets = [
  { name: 'USC Official Logo – Primary', type: 'Logos', format: 'PNG/SVG', size: '2.4 MB', updated: 'Aug 15, 2025' },
  { name: 'USC Official Logo – Secondary', type: 'Logos', format: 'PNG/SVG', size: '1.8 MB', updated: 'Aug 15, 2025' },
  { name: 'Session Coverage Template', type: 'Templates', format: 'PSD/Canva', size: '15.2 MB', updated: 'Jan 10, 2026' },
  { name: 'Resolution Publication Template', type: 'Templates', format: 'DOCX/Canva', size: '3.1 MB', updated: 'Jan 10, 2026' },
  { name: 'USC Week 2026 Poster', type: 'Publication Materials', format: 'PDF/PNG', size: '8.5 MB', updated: 'Jun 1, 2026' },
  { name: 'Official Caption – Session Opening', type: 'Captions', format: 'TXT', size: '12 KB', updated: 'Jul 1, 2026' },
  { name: 'Inauguration Ceremony Photos', type: 'Photos', format: 'ZIP', size: '124 MB', updated: 'Aug 20, 2025' },
  { name: 'USC Week 2025 Highlights', type: 'Videos', format: 'MP4', size: '256 MB', updated: 'Mar 15, 2026' },
  { name: 'Brand Color Palette Guide', type: 'Publication Materials', format: 'PDF', size: '1.2 MB', updated: 'Aug 15, 2025' },
];

export const turnoverArchives = [
  {
    year: '2025-2026',
    status: 'In Progress',
    checklist: [
      { item: 'Official correspondence files', done: true },
      { item: 'Financial records and reports', done: true },
      { item: 'Project documentation', done: true },
      { item: 'Committee reports compilation', done: false },
      { item: 'Media assets and branding files', done: false },
      { item: 'Legislative records archive', done: true },
      { item: 'Institutional memory notes', done: false },
    ],
    files: 47,
    notes: 'Current administration turnover in progress. GOMS pilot documentation included.',
  },
  {
    year: '2024-2025',
    status: 'Complete',
    checklist: [
      { item: 'Official correspondence files', done: true },
      { item: 'Financial records and reports', done: true },
      { item: 'Project documentation', done: true },
      { item: 'Committee reports compilation', done: true },
      { item: 'Media assets and branding files', done: true },
      { item: 'Legislative records archive', done: true },
      { item: 'Institutional memory notes', done: true },
    ],
    files: 132,
    notes: 'Full turnover completed. Key projects: USC Week 2025, Grievance Portal v1.',
  },
  {
    year: '2023-2024',
    status: 'Complete',
    checklist: [
      { item: 'Official correspondence files', done: true },
      { item: 'Financial records and reports', done: true },
      { item: 'Project documentation', done: true },
      { item: 'Committee reports compilation', done: true },
      { item: 'Media assets and branding files', done: true },
      { item: 'Legislative records archive', done: true },
      { item: 'Institutional memory notes', done: true },
    ],
    files: 98,
    notes: 'Post-pandemic operations transition. Digital archive initiative launched.',
  },
];

export const userRoles = [
  { role: 'System Administrator', description: 'Full system access, user management, and configuration', permissions: ['Read', 'Write', 'Upload', 'Manage', 'Approve'], count: 2 },
  { role: 'Chairperson', description: 'Executive oversight, approval authority, and council-wide visibility', permissions: ['Read', 'Write', 'Upload', 'Approve'], count: 1 },
  { role: 'Vice Chairperson', description: 'Deputy executive functions and committee coordination', permissions: ['Read', 'Write', 'Upload', 'Approve'], count: 1 },
  { role: 'Secretary', description: 'Document management, minutes, and legislative records', permissions: ['Read', 'Write', 'Upload', 'Manage'], count: 1 },
  { role: 'Committee Chairperson', description: 'Committee-level project and task management', permissions: ['Read', 'Write', 'Upload'], count: 6 },
  { role: 'Councilor', description: 'Participate in legislative processes and assigned tasks', permissions: ['Read', 'Write', 'Upload'], count: 17 },
  { role: 'Viewer', description: 'Read-only access to public documents and announcements', permissions: ['View Only'], count: 0 },
];
