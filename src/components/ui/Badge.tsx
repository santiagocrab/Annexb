import { type ReactNode } from 'react';

const variants: Record<string, string> = {
  Planning: 'bg-slate-100 text-slate-700 border-slate-200',
  Ongoing: 'bg-blue-50 text-blue-700 border-blue-200',
  'In Progress': 'bg-blue-50 text-blue-700 border-blue-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Delayed: 'bg-red-50 text-red-700 border-red-200',
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Filed: 'bg-slate-100 text-slate-700 border-slate-200',
  'Under Deliberation': 'bg-amber-50 text-amber-700 border-amber-200',
  Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Returned: 'bg-orange-50 text-orange-700 border-orange-200',
  Archived: 'bg-gray-100 text-gray-600 border-gray-200',
  Published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Draft: 'bg-amber-50 text-amber-700 border-amber-200',
  'Not Started': 'bg-gray-100 text-gray-500 border-gray-200',
  Uploaded: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  High: 'bg-red-50 text-red-700 border-red-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  Low: 'bg-slate-100 text-slate-600 border-slate-200',
  Urgent: 'bg-red-100 text-red-800 border-red-300',
  'For Review': 'bg-amber-50 text-amber-700 border-amber-200',
  Compliant: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'At Risk': 'bg-amber-50 text-amber-700 border-amber-200',
  'Non-Compliant': 'bg-red-50 text-red-700 border-red-200',
  Chairperson: 'bg-gold-500/15 text-gold-700 border-gold-500/30',
  'Vice Chairperson': 'bg-purple-50 text-purple-700 border-purple-200',
  Member: 'bg-navy-50 text-navy-700 border-navy-200',
  'Focal Person': 'bg-teal-50 text-teal-700 border-teal-200',
  'Project Head': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Secretary: 'bg-slate-100 text-slate-600 border-slate-200',
  Active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Scheduled: 'bg-blue-50 text-blue-700 border-blue-200',
  Submission: 'bg-purple-50 text-purple-700 border-purple-200',
  'In Progress Archive': 'bg-blue-50 text-blue-700 border-blue-200',
  Complete: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

interface BadgeProps {
  children: ReactNode;
  variant?: string;
}

export function Badge({ children, variant }: BadgeProps) {
  const key = variant || String(children);
  const style = variants[key] || 'bg-navy-50 text-navy-700 border-navy-200';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${style}`}>
      {children}
    </span>
  );
}
