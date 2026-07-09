import { useState } from 'react';
import { X } from 'lucide-react';
import { COMMITTEES } from '../../data/committees';
import type { CommitteeId } from '../../data/committees';

interface CommitteeTabsProps {
  selectedId: CommitteeId;
  onSelect: (id: CommitteeId) => void;
  filterIds?: CommitteeId[];
  compact?: boolean;
}

export function CommitteeTabs({ selectedId, onSelect, filterIds, compact }: CommitteeTabsProps) {
  const list = filterIds
    ? COMMITTEES.filter((c) => filterIds.includes(c.id))
    : COMMITTEES;

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {list.map((c) => (
        <button
          key={c.id}
          onClick={() => onSelect(c.id)}
          className={`${compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-xs'} font-medium rounded-lg border transition-colors ${
            selectedId === c.id
              ? 'bg-navy-800 text-white border-navy-800'
              : 'bg-white text-navy-700 border-gray-200 hover:border-navy-300 hover:bg-navy-50'
          }`}
        >
          {compact ? c.name.replace(' Committee', '') : c.name}
        </button>
      ))}
    </div>
  );
}

interface AssignTaskModalProps {
  open: boolean;
  onClose: () => void;
  committeeName?: string;
  members?: string[];
}

export function AssignTaskModal({ open, onClose, committeeName, members = [] }: AssignTaskModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-navy-900">Assign Task</h3>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-600">Task Title</label>
            <input className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="Enter task title" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600">Task Description</label>
            <textarea className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm h-20" placeholder="Describe the task" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-600">Assigned Member</label>
              <select className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm">
                <option>Select member</option>
                {members.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Committee</label>
              <input readOnly value={committeeName ?? ''} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-600">Priority</label>
              <select className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm">
                <option>Low</option><option>Medium</option><option>High</option><option>Urgent</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">Due Date</label>
              <input type="date" className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600">Attachment / Link</label>
            <input className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="URL or file reference" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600">Remarks</label>
            <input className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm" placeholder="Optional remarks" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-xl">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 text-sm bg-navy-800 text-white font-medium rounded-lg hover:bg-navy-700">Assign Task</button>
        </div>
      </div>
    </div>
  );
}

export function useCommitteeSelection(initialId: CommitteeId) {
  const [selectedId, setSelectedId] = useState<CommitteeId>(initialId);
  return { selectedId, setSelectedId };
}
