export interface ServiceItem {
  id: string;
  name: string;
  category: 'refrigerator' | 'microwave' | 'washing-machine';
  description: string;
  commonIssues: string[];
  maintenanceTips: string[];
  image: string;
}

export interface BookingRequest {
  id: string;
  customerName: string;
  customerPhone: string;
  applianceType: 'refrigerator' | 'microwave' | 'washing-machine';
  applianceModel?: string;
  issueType: string;
  description: string;
  bookingDate: string;
  bookingTimeSlot: string;
  address: string;
  status: 'pending' | 'confirmed' | 'technician_assigned' | 'completed';
  createdAt: string;
  estimatedLaborCost?: string;
}

export interface Review {
  id: string;
  author: string;
  stars: number;
  comment: string;
  appliance: string;
  date: string;
  verified: boolean;
}

export interface TroubleshootIssue {
  id: string;
  category: 'refrigerator' | 'microwave' | 'washing-machine';
  issue: string;
  symptoms: string[];
  possibleCause: string;
  recommendation: string;
  estimatedLabor: string;
}
