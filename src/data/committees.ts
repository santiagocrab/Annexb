/**
 * USC Committee Structure — editable per IRG / future resolutions.
 * Update COMMITTEE_NAMES to match official USC Internal Rules of Government.
 */
import { USC_COUNCILORS, DEMO_COUNCILOR_IDS } from './uscRoster';
export const COMMITTEE_NAMES = [
  'Rules and Development Committee',
  'Finance Committee',
  'Ways and Means Committee',
  'Information Committee',
  'Media Committee',
  'External Affairs Committee',
  'Grievance Committee',
  'Emergency and Response Committee',
  'Research and Development Committee',
  'Academic Affairs Committee',
  'Student Welfare Committee',
  'Project Management Committee',
  'Sports and Wellness Committee',
  'Culture and Arts Committee',
  'Environmental Affairs Committee',
  'Gender and Development Committee',
  'Scholarship Committee',
  'Curriculum Committee',
  'Ethics and Discipline Committee',
  'Public Relations Committee',
] as const;

export type CommitteeId =
  | 'rules-dev' | 'finance' | 'ways-means' | 'information' | 'media'
  | 'external-affairs' | 'grievance' | 'emergency' | 'research-dev'
  | 'academic-affairs' | 'student-welfare' | 'project-mgmt' | 'sports-wellness'
  | 'culture-arts' | 'environmental' | 'gad' | 'scholarship' | 'curriculum'
  | 'ethics' | 'public-relations';

export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TaskStatus = 'Not Started' | 'Ongoing' | 'For Review' | 'Completed' | 'Returned';
export type CommitteeRole =
  | 'Chairperson'
  | 'Vice Chairperson'
  | 'Member'
  | 'Focal Person'
  | 'Project Head'
  | 'Secretary';

export const CHAIR_ROLES: CommitteeRole[] = ['Chairperson', 'Vice Chairperson'];

export function isChairRole(role: CommitteeRole): boolean {
  return CHAIR_ROLES.includes(role);
}

export interface Committee {
  id: CommitteeId;
  name: string;
  chair: string;
  viceChair?: string;
  memberCount: number;
  activeTasks: number;
  completedTasks: number;
  pendingReports: number;
  progress: number;
  complianceStatus: 'Compliant' | 'At Risk' | 'Non-Compliant';
  remarks?: string;
  upcomingDeadline?: string;
}

export interface CommitteeTask {
  id: string;
  title: string;
  description: string;
  assignedMember: string;
  assignedMemberId: string;
  committeeId: CommitteeId;
  committee: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  attachment?: string;
  remarks?: string;
  assignedBy?: string;
  assignedById?: string;
}

export interface CouncilorMembership {
  committeeId: CommitteeId;
  committee: string;
  role: CommitteeRole;
}

export interface Councilor {
  id: string;
  name: string;
  position: string;
  memberships: CouncilorMembership[];
}

export interface PendingCommitteeReport {
  id: string;
  committeeId: CommitteeId;
  committee: string;
  title: string;
  dueDate: string;
  status: 'Draft' | 'Pending Submission' | 'Submitted' | 'Returned';
  chairpersonId: string;
}

export interface CommitteeMemberRow {
  councilorName: string;
  councilorId: string;
  position: string;
  roleInCommittee: CommitteeRole;
  assignedTasks: number;
  taskStatus: string;
  dueDate: string;
  remarks: string;
}

const COMMITTEE_IDS: CommitteeId[] = [
  'rules-dev', 'finance', 'ways-means', 'information', 'media',
  'external-affairs', 'grievance', 'emergency', 'research-dev',
  'academic-affairs', 'student-welfare', 'project-mgmt', 'sports-wellness',
  'culture-arts', 'environmental', 'gad', 'scholarship', 'curriculum',
  'ethics', 'public-relations',
];

const CHAIR_COUNCILOR_IDS = [
  'kurt-lozada', 'may-calantas', 'beneil-caperocho', 'james-remegio', 'kim-galfo',
  'adriane-legislador', 'meriel-dumapit', 'jeb-hombrebueno', 'cymar-adraneda',
  'riena-tabing', 'ada-misplacido', 'daron-parreno', 'martini-gayares', 'justine-panes',
  'reaven-siasat', 'adrianne-treyes', 'kyle-pena', 'kurt-lozada', 'may-calantas', 'beneil-caperocho',
];

const CHAIRS = CHAIR_COUNCILOR_IDS.map((id) => USC_COUNCILORS.find((c) => c.id === id)!.name);

const PROGRESS = [92, 78, 85, 78, 65, 55, 40, 88, 70, 82, 75, 68, 60, 72, 58, 80, 77, 83, 45, 62];
const ACTIVE = [8, 6, 5, 7, 5, 4, 3, 4, 5, 6, 5, 7, 4, 5, 3, 4, 5, 6, 2, 4];
const COMPLETED = [14, 10, 9, 9, 5, 5, 2, 6, 8, 11, 8, 10, 6, 7, 4, 8, 9, 10, 3, 5];
const REPORTS = [0, 1, 0, 1, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1];
const COMPLIANCE: Committee['complianceStatus'][] = [
  'Compliant', 'Compliant', 'Compliant', 'Compliant', 'At Risk', 'At Risk',
  'Non-Compliant', 'Compliant', 'Compliant', 'Compliant', 'Compliant', 'At Risk',
  'At Risk', 'Compliant', 'Non-Compliant', 'Compliant', 'Compliant', 'Compliant',
  'Non-Compliant', 'At Risk',
];

export const COMMITTEES: Committee[] = COMMITTEE_NAMES.map((name, i) => ({
  id: COMMITTEE_IDS[i],
  name,
  chair: CHAIRS[i],
  memberCount: 4 + (i % 5),
  activeTasks: ACTIVE[i],
  completedTasks: COMPLETED[i],
  pendingReports: REPORTS[i],
  progress: PROGRESS[i],
  complianceStatus: COMPLIANCE[i],
  remarks: COMPLIANCE[i] === 'Non-Compliant' ? 'Overdue submissions require follow-up' :
    COMPLIANCE[i] === 'At Risk' ? 'Approaching deadline on key deliverables' : 'On track',
  upcomingDeadline: `Jul ${10 + (i % 20)}, 2026`,
}));

const EXTRA_MEMBERSHIPS: Record<string, CouncilorMembership[]> = {
  'james-remegio': [
    { committeeId: 'media', committee: 'Media Committee', role: 'Member' },
    { committeeId: 'rules-dev', committee: 'Rules and Development Committee', role: 'Member' },
    { committeeId: 'external-affairs', committee: 'External Affairs Committee', role: 'Member' },
  ],
  'kim-galfo': [
    { committeeId: 'information', committee: 'Information Committee', role: 'Member' },
    { committeeId: 'academic-affairs', committee: 'Academic Affairs Committee', role: 'Member' },
  ],
  'kyle-pena': [
    { committeeId: 'information', committee: 'Information Committee', role: 'Focal Person' },
  ],
  'daron-parreno': [
    { committeeId: 'information', committee: 'Information Committee', role: 'Project Head' },
    { committeeId: 'project-mgmt', committee: 'Project Management Committee', role: 'Member' },
  ],
};

export const COUNCILORS: Councilor[] = USC_COUNCILORS.map((c) => {
  const chairMemberships: CouncilorMembership[] = COMMITTEE_IDS.reduce<CouncilorMembership[]>((acc, committeeId, i) => {
    if (CHAIR_COUNCILOR_IDS[i] === c.id) {
      acc.push({ committeeId, committee: COMMITTEE_NAMES[i], role: 'Chairperson' });
    }
    return acc;
  }, []);
  const extra = EXTRA_MEMBERSHIPS[c.id] ?? [];
  const seen = new Set(chairMemberships.map((m) => m.committeeId));
  const memberships = [
    ...chairMemberships,
    ...extra.filter((m) => !seen.has(m.committeeId)),
  ];
  return { id: c.id, name: c.name, position: 'Councilor', memberships };
});

export const DEMO_COUNCILORS = DEMO_COUNCILOR_IDS.map((id) => ({
  id,
  label: USC_COUNCILORS.find((c) => c.id === id)!.shortName,
}));

export const DEMO_COUNCILOR_ID = 'james-remegio';

export const COMMITTEE_TASKS: CommitteeTask[] = [
  {
    id: 't1', title: 'Prepare USC Week promotional materials',
    description: 'Design and produce promotional assets for USC Week 2026 opening ceremonies.',
    assignedMember: 'Hon. Kyle Mekah Ann Dela Peña', assignedMemberId: 'kyle-pena',
    committeeId: 'information', committee: 'Information Committee',
    priority: 'High', status: 'Ongoing', dueDate: 'Jul 12, 2026',
    attachment: 'usc-week-brief.pdf', assignedBy: 'Hon. James Remegio', assignedById: 'james-remegio',
    remarks: 'Draft v2 in progress',
  },
  {
    id: 't2', title: 'Update student information bulletin',
    description: 'Revise and publish the Q3 student information bulletin.',
    assignedMember: 'Hon. Kim Ashley Galfo', assignedMemberId: 'kim-galfo',
    committeeId: 'information', committee: 'Information Committee',
    priority: 'Medium', status: 'Not Started', dueDate: 'Jul 18, 2026',
    assignedBy: 'Hon. James Remegio', assignedById: 'james-remegio',
  },
  {
    id: 't3', title: 'Draft GOMS implementation guidelines',
    description: 'Prepare committee input for USC-GOMS pilot guidelines.',
    assignedMember: 'Hon. James Remegio', assignedMemberId: 'james-remegio',
    committeeId: 'rules-dev', committee: 'Rules and Development Committee',
    priority: 'Urgent', status: 'For Review', dueDate: 'Jul 10, 2026',
    attachment: 'goms-guidelines-draft.docx', assignedBy: 'Hon. Kurt Andrei Lozada', assignedById: 'kurt-lozada',
    remarks: 'Awaiting Rules committee chair review',
  },
  {
    id: 't4', title: 'Social media content plan review',
    description: 'Review and approve USC Week social media content calendar.',
    assignedMember: 'Hon. James Remegio', assignedMemberId: 'james-remegio',
    committeeId: 'media', committee: 'Media Committee',
    priority: 'Medium', status: 'Ongoing', dueDate: 'Jul 14, 2026',
    assignedBy: 'Hon. Kim Ashley Galfo', assignedById: 'kim-galfo',
  },
  {
    id: 't5', title: 'NGO partnership coordination letter',
    description: 'Draft official correspondence for external NGO partnership.',
    assignedMember: 'Hon. James Remegio', assignedMemberId: 'james-remegio',
    committeeId: 'external-affairs', committee: 'External Affairs Committee',
    priority: 'High', status: 'Returned', dueDate: 'Jul 8, 2026',
    assignedBy: 'Hon. Adriane Legislador', assignedById: 'adriane-legislador',
    remarks: 'Revise partner contact details',
  },
  {
    id: 't6', title: 'Coordinate campus-wide announcement',
    description: 'Schedule and coordinate campus-wide USC Week announcement.',
    assignedMember: 'Hon. Daron Matthew Parreño', assignedMemberId: 'daron-parreno',
    committeeId: 'information', committee: 'Information Committee',
    priority: 'Medium', status: 'Not Started', dueDate: 'Jul 22, 2026',
    assignedBy: 'Hon. James Remegio', assignedById: 'james-remegio',
  },
  {
    id: 't7', title: 'Q2 Committee Report compilation',
    description: 'Compile and submit Q2 Information Committee report.',
    assignedMember: 'Hon. Kyle Mekah Ann Dela Peña', assignedMemberId: 'kyle-pena',
    committeeId: 'information', committee: 'Information Committee',
    priority: 'High', status: 'For Review', dueDate: 'Jul 15, 2026',
    attachment: 'q2-report-draft.pdf', assignedBy: 'Hon. James Remegio', assignedById: 'james-remegio',
  },
  {
    id: 't8', title: 'USC Week theme documentation',
    description: 'Finalize theme reference document for USC Week 2026.',
    assignedMember: 'Hon. Daron Matthew Parreño', assignedMemberId: 'daron-parreno',
    committeeId: 'information', committee: 'Information Committee',
    priority: 'Low', status: 'Completed', dueDate: 'Jun 10, 2026',
    assignedBy: 'Hon. James Remegio', assignedById: 'james-remegio',
  },
  {
    id: 't9', title: 'Design official USC social media templates',
    description: 'Create branded templates for committee social media posts.',
    assignedMember: 'Hon. James Remegio', assignedMemberId: 'james-remegio',
    committeeId: 'media', committee: 'Media Committee',
    priority: 'High', status: 'Ongoing', dueDate: 'Jul 16, 2026',
    assignedBy: 'Hon. Kim Ashley Galfo', assignedById: 'kim-galfo',
  },
  {
    id: 't10', title: 'Produce session coverage highlights reel',
    description: 'Edit and publish legislative session highlight video.',
    assignedMember: 'Hon. Martini Dirk Amare Gayares', assignedMemberId: 'martini-gayares',
    committeeId: 'media', committee: 'Media Committee',
    priority: 'Medium', status: 'Not Started', dueDate: 'Jul 20, 2026',
    assignedBy: 'Hon. Kim Ashley Galfo', assignedById: 'kim-galfo',
  },
  {
    id: 't11', title: 'Academic calendar coordination memo',
    description: 'Draft coordination memo with Academic Affairs for USC activities.',
    assignedMember: 'Hon. Kim Ashley Galfo', assignedMemberId: 'kim-galfo',
    committeeId: 'academic-affairs', committee: 'Academic Affairs Committee',
    priority: 'Medium', status: 'Ongoing', dueDate: 'Jul 25, 2026',
    assignedBy: 'Hon. Riena Mae Tabing', assignedById: 'riena-tabing',
  },
  {
    id: 't12', title: 'USC Week press release draft',
    description: 'Prepare official press release for USC Week 2026 launch.',
    assignedMember: 'Hon. Kim Ashley Galfo', assignedMemberId: 'kim-galfo',
    committeeId: 'information', committee: 'Information Committee',
    priority: 'High', status: 'Ongoing', dueDate: 'Jul 11, 2026',
    assignedBy: 'Hon. James Remegio', assignedById: 'james-remegio',
  },
];

export const PENDING_REPORTS: PendingCommitteeReport[] = [
  {
    id: 'r1', committeeId: 'information', committee: 'Information Committee',
    title: 'Q2 Committee Report', dueDate: 'Jul 20, 2026',
    status: 'Pending Submission', chairpersonId: 'james-remegio',
  },
  {
    id: 'r2', committeeId: 'information', committee: 'Information Committee',
    title: 'USC Week 2026 Progress Report', dueDate: 'Jul 30, 2026',
    status: 'Draft', chairpersonId: 'james-remegio',
  },
  {
    id: 'r3', committeeId: 'media', committee: 'Media Committee',
    title: 'Q2 Media Coverage Report', dueDate: 'Jul 18, 2026',
    status: 'Pending Submission', chairpersonId: 'kim-galfo',
  },
];

export function getCommittee(id: CommitteeId): Committee | undefined {
  return COMMITTEES.find((c) => c.id === id);
}

export function getCommitteeName(id: CommitteeId): string {
  return getCommittee(id)?.name ?? id;
}

export function getTasksByCommittee(committeeId: CommitteeId): CommitteeTask[] {
  return COMMITTEE_TASKS.filter((t) => t.committeeId === committeeId);
}

export function getTasksByCouncilor(councilorId: string): CommitteeTask[] {
  return COMMITTEE_TASKS.filter((t) => t.assignedMemberId === councilorId);
}

export function getCouncilor(id: string): Councilor | undefined {
  return COUNCILORS.find((c) => c.id === id);
}

export function getMemberRows(committeeId: CommitteeId): CommitteeMemberRow[] {
  const members = COUNCILORS.filter((c) =>
    c.memberships.some((m) => m.committeeId === committeeId),
  );
  return members.map((c) => {
    const membership = c.memberships.find((m) => m.committeeId === committeeId)!;
    const tasks = getTasksByCommittee(committeeId).filter((t) => t.assignedMemberId === c.id);
    const active = tasks.filter((t) => t.status !== 'Completed');
    const nextDue = active.sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];
    return {
      councilorName: c.name,
      councilorId: c.id,
      position: c.position,
      roleInCommittee: membership.role,
      assignedTasks: tasks.length,
      taskStatus: active[0]?.status ?? '—',
      dueDate: nextDue?.dueDate ?? '—',
      remarks: active[0]?.remarks ?? 'No active tasks',
    };
  });
}

export function getTasksAssignedByCouncilor(councilorId: string): CommitteeTask[] {
  return COMMITTEE_TASKS.filter((t) => t.assignedById === councilorId);
}

export function getCommitteeRole(councilorId: string, committeeId: CommitteeId): CommitteeRole | null {
  const councilor = getCouncilor(councilorId);
  return councilor?.memberships.find((m) => m.committeeId === committeeId)?.role ?? null;
}

export function getChairCommittees(councilorId: string) {
  const councilor = getCouncilor(councilorId);
  return councilor?.memberships.filter((m) => isChairRole(m.role)) ?? [];
}

export function getMemberCommittees(councilorId: string) {
  const councilor = getCouncilor(councilorId);
  return councilor?.memberships.filter((m) => !isChairRole(m.role)) ?? [];
}

export function getPendingReportsForChair(councilorId: string): PendingCommitteeReport[] {
  return PENDING_REPORTS.filter((r) => r.chairpersonId === councilorId);
}

export function getUpcomingDeadlinesForCouncilor(councilorId: string) {
  const tasks = getTasksByCouncilor(councilorId).filter((t) => t.status !== 'Completed');
  const reports = getPendingReportsForChair(councilorId);
  return [
    ...tasks.map((t) => ({ type: 'task' as const, title: t.title, committee: t.committee, date: t.dueDate, priority: t.priority })),
    ...reports.map((r) => ({ type: 'report' as const, title: r.title, committee: r.committee, date: r.dueDate, priority: 'High' as const })),
  ].sort((a, b) => a.date.localeCompare(b.date));
}

export function canManageCommittee(councilorId: string, committeeId: CommitteeId): boolean {
  const role = getCommitteeRole(councilorId, committeeId);
  return role ? isChairRole(role) : false;
}

export function getCouncilorWorkload(councilorId: string) {
  const tasks = getTasksByCouncilor(councilorId);
  const byCommittee = tasks.reduce<Record<string, CommitteeTask[]>>((acc, t) => {
    if (!acc[t.committee]) acc[t.committee] = [];
    acc[t.committee].push(t);
    return acc;
  }, {});
  return { total: tasks.length, active: tasks.filter((t) => t.status !== 'Completed').length, byCommittee };
}

export const INFORMATION_COMMITTEE_ID: CommitteeId = 'information';
export const MEDIA_COMMITTEE_ID: CommitteeId = 'media';
export const DEMO_CHAIR_COMMITTEE_ID = INFORMATION_COMMITTEE_ID;
