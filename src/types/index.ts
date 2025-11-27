export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  count?: number;
}

export interface Document {
  id: string;
  title: string;
  type: 'web' | 'pdf' | 'doc' | 'xls';
  uploadedAt: string;
  status: 'approved' | 'pending' | 'rejected';
}

export interface ClaimSummary {
  id: string;
  claimNumber: string;
  policyNumber: string;
  insuredName: string;
  dateOfLoss: string;
  status: 'open' | 'in-progress' | 'completed' | 'rejected';
  documents: Document[];
}

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  active?: boolean;
}

export interface StatusBadgeProps {
  status: 'approved' | 'pending' | 'rejected' | 'open' | 'in-progress' | 'completed';
  className?: string;
}
