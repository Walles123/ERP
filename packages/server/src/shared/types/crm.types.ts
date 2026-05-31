import { BaseEntity, UUID, Address, ContactInfo } from './common.types';

export interface Lead extends BaseEntity {
  companyName: string;
  contactName: string;
  email?: string;
  phone?: string;
  source: string;           // WEBSITE, REFERRAL, COLD_CALL, etc.
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'LOST';
  assignedTo?: UUID;
  notes?: string;
}

export interface Opportunity extends BaseEntity {
  leadId?: UUID;
  customerId?: UUID;
  name: string;
  stage: 'QUALIFICATION' | 'ANALYSIS' | 'PROPOSAL' | 'NEGOTIATION' | 'CLOSED_WON' | 'CLOSED_LOST';
  expectedValue: number;
  probability: number;      // 0-100
  expectedCloseDate?: string;
  assignedTo?: UUID;
  notes?: string;
}

export interface Contact {
  id: UUID;
  name: string;
  email?: string;
  phone?: string;
  title?: string;
  companyId?: UUID;
  customerId?: UUID;
  isPrimary: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Activity {
  id: UUID;
  companyId: UUID;
  entityType: 'LEAD' | 'OPPORTUNITY' | 'CUSTOMER' | 'CONTACT';
  entityId: UUID;
  type: 'MEETING' | 'CALL' | 'EMAIL' | 'NOTE' | 'TASK';
  subject: string;
  description?: string;
  dueDate?: string;
  completedAt?: string;
  assignedTo: UUID;
  createdBy: UUID;
}

export interface LeadRequest {
  companyName: string;
  contactName: string;
  email?: string;
  phone?: string;
  source?: string;
  assignedTo?: UUID;
  notes?: string;
}

export interface OpportunityRequest {
  leadId?: UUID;
  name: string;
  stage?: string;
  expectedValue?: number;
  probability?: number;
  expectedCloseDate?: string;
  assignedTo?: UUID;
}
