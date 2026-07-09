/**
 * Committee-specific permissions for a single Councilor account.
 * A councilor may be Chairperson in one committee and Member in another.
 */

import type { CommitteeId } from '../data/committees';
import {
  getCouncilor, getCommitteeRole, isChairRole,
} from '../data/committees';

export interface CommitteePermissions {
  canAssignTasks: boolean;
  canReviewSubmissions: boolean;
  canReturnForRevision: boolean;
  canMarkCompleted: boolean;
  canUploadReports: boolean;
  canManageCommittee: boolean;
  canViewAssignedTasks: boolean;
  canUpdateProgress: boolean;
  canUploadDeliverables: boolean;
  canSubmitUpdates: boolean;
}

const MEMBER_PERMISSIONS: CommitteePermissions = {
  canAssignTasks: false,
  canReviewSubmissions: false,
  canReturnForRevision: false,
  canMarkCompleted: false,
  canUploadReports: false,
  canManageCommittee: false,
  canViewAssignedTasks: true,
  canUpdateProgress: true,
  canUploadDeliverables: true,
  canSubmitUpdates: true,
};

const CHAIR_PERMISSIONS: CommitteePermissions = {
  canAssignTasks: true,
  canReviewSubmissions: true,
  canReturnForRevision: true,
  canMarkCompleted: true,
  canUploadReports: true,
  canManageCommittee: true,
  canViewAssignedTasks: true,
  canUpdateProgress: true,
  canUploadDeliverables: true,
  canSubmitUpdates: true,
};

export function getPermissionsForCommittee(
  councilorId: string,
  committeeId: CommitteeId,
): CommitteePermissions | null {
  const role = getCommitteeRole(councilorId, committeeId);
  if (!role) return null;
  return isChairRole(role) ? { ...CHAIR_PERMISSIONS } : { ...MEMBER_PERMISSIONS };
}

export function getCouncilorSummary(councilorId: string) {
  const councilor = getCouncilor(councilorId);
  if (!councilor) return null;

  const chaired = councilor.memberships.filter((m) => isChairRole(m.role));
  const memberOf = councilor.memberships.filter((m) => !isChairRole(m.role));

  return { councilor, chaired, memberOf, chairCount: chaired.length, memberCount: memberOf.length };
}
