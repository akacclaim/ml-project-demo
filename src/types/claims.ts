export type NavPage = 'claims' | 'reports' | 'settings';

export type ClaimStatus = 'Active' | 'Closed';
export type ClaimPrediction = 'Approved' | 'Denied' | 'Pending';
export type ClaimModel = 'Main' | 'Fallback';
export type ClaimDataQuality = 'Complete' | 'Partial';

export type OutcomeFilter = 'All' | 'Approved' | 'Denied' | 'Pending' | 'Not predicted';
export type EscalationFilter = 'All' | 'Escalated' | 'Not escalated';
export type SortOption = 'newest' | 'oldest' | 'claimId';

export type FeedbackCategory =
  | 'Wrong Prediction'
  | 'Missing Data'
  | 'Usability Issue'
  | 'Other';

export interface ClaimRecord {
  id: string;
  claimant: string;
  received: string;
  receivedTimestamp: number;
  status: ClaimStatus;
  mockPrediction: ClaimPrediction;
  mockModel: ClaimModel;
  mockDataQuality: ClaimDataQuality;
  predicted: boolean;
  outcome: ClaimPrediction | null;
  model: ClaimModel | null;
  dataQuality: ClaimDataQuality | null;
  escalation: 'Escalated' | null;
}

export interface FeedbackSubmission {
  id: string;
  category: FeedbackCategory;
  message: string;
  claimId: string | null;
  timestamp: string;
}
