// FIX: Removed self-import of 'User' which was causing a conflict with the local declaration.
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface FamilyMember {
  id: number;
  name: string;
  relationship: string;
  dob: string;
  age?: number;
}

export interface ActivityLog {
  id: number;
  date: string;
  product: 'Health' | 'Life' | 'Motor' | 'General';
  activity: string;
  remarks: string;
}

export interface PolicyLeadDetails {
  suggestedInsurer: string;
  suggestedPlan: string;
  suggestedSumInsured: number;
}

export interface Vehicle {
  id: string;
  regNo?: string;
  mmv: string; // Make, Model, Variant
  yearOfManufacturing?: number;
  premium?: number;
  idv?: number;
  expiryDate: string;
  insurer?: string;
}

export interface ActivePolicy {
  id: string;
  insurer: string;
  plan: string;
  sumInsured: number;
  premium?: number;
  renewalDate: string;
  planType?: string; // For Life insurance
  insuredName?: string; // For Life insurance
}

export interface PolicyDetails {
  status: 'Opportunity' | 'Active' | 'OutOfScope' | 'Declined';
  reason?: string;
  tentativePremium?: number;
  potentialPayout?: number;
  followUpDate?: string | null;
  isDeclined?: boolean;
  declineReason?: string;
  leadDetails?: PolicyLeadDetails;
  cjLink?: string | null;
  policies?: ActivePolicy[];
  vehicles?: Vehicle[];
  renewalDate?: string;
}

export interface Customer {
  id: number;
  name: string;
  contact: string;
  pan?: string;
  alternateContact?: string | null;
  email?: string;
  city?: string;
  area?: string;
  fullAddress?: string;
  dob?: string;
  maritalStatus?: 'Single' | 'Married';
  occupation?: string;
  leadSource?: string;
  vehicleCount?: number;
  familyMembers?: FamilyMember[];
  activityLog?: ActivityLog[];
  policies: {
    health: PolicyDetails;
    life: PolicyDetails;
    motor: PolicyDetails;
  };
}

export interface Agent {
    name: string;
    title: string;
    phone: string;
    email: string;
    photoUrl: string;
}