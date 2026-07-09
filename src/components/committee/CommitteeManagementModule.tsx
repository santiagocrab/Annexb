import { useState } from 'react';
import { PageHeader } from '../ui/PageHeader';
import { CommitteeTabs, AssignTaskModal, useCommitteeSelection } from './CommitteeTabs';
import { CommitteeDetailPanel } from './CommitteeDetailPanel';
import { COMMITTEES, type CommitteeId } from '../../data/committees';

interface CommitteeManagementModuleProps {
  title?: string;
  description?: string;
  showChairActions?: boolean;
  filterCommitteeIds?: CommitteeId[];
  initialCommitteeId?: CommitteeId;
}

export function CommitteeManagementModule({
  title = 'Committee Management',
  description = 'Manage all USC standing committees, members, and task assignments.',
  showChairActions = false,
  filterCommitteeIds,
  initialCommitteeId = 'information',
}: CommitteeManagementModuleProps) {
  const { selectedId, setSelectedId } = useCommitteeSelection(initialCommitteeId);
  const [modalOpen, setModalOpen] = useState(false);
  const committee = COMMITTEES.find((c) => c.id === selectedId);
  const memberNames = committee ? [committee.chair, 'Hon. James Remegio', 'Hon. Kyle Mekah Ann Dela Peña', 'Hon. Daron Matthew Parreño'] : [];

  return (
    <div>
      <PageHeader title={title} description={description} />
      <CommitteeTabs selectedId={selectedId} onSelect={setSelectedId} filterIds={filterCommitteeIds} compact />
      <CommitteeDetailPanel
        committeeId={selectedId}
        showActions={showChairActions}
        onAssignTask={() => setModalOpen(true)}
      />
      <AssignTaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        committeeName={committee?.name}
        members={memberNames}
      />
    </div>
  );
}
