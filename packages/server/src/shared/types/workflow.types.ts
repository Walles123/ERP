import { BaseEntity, UUID } from './common.types';

export type ApprovalStrategy = 'ANY' | 'SEQUENTIAL' | 'ALL';

export interface WorkflowDefinition extends BaseEntity {
  name: string;
  entityType: string;        // SalesOrder, PurchaseOrder, Invoice, etc.
  triggerCondition: {
    field: string;
    operator: 'eq' | 'gt' | 'gte' | 'lt' | 'lte' | 'ne';
    value: number | string | boolean;
  };
  approvalStrategy: ApprovalStrategy;
  isActive: boolean;
  approvers: WorkflowApprover[];
}

export interface WorkflowApprover {
  id: UUID;
  workflowId: UUID;
  userId: UUID;
  approvalOrder: number;
}

export interface WorkflowInstance extends BaseEntity {
  workflowId: UUID;
  entityType: string;
  entityId: UUID;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  requestedBy: UUID;
  resolvedAt?: string;
  approvals: WorkflowApproval[];
}

export interface WorkflowApproval {
  id: UUID;
  workflowInstanceId: UUID;
  userId: UUID;
  decision: 'APPROVED' | 'REJECTED';
  comment?: string;
  decidedAt?: string;
}

export interface CreateWorkflowRequest {
  name: string;
  entityType: string;
  triggerCondition: Record<string, unknown>;
  approvalStrategy: ApprovalStrategy;
  approverIds: UUID[];
}
