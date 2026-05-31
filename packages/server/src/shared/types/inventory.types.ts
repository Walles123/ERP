import { BaseEntity, UUID } from './common.types';

export interface Location extends BaseEntity {
  code: string;
  name: string;
  isDefault: boolean;
  isActive: boolean;
}

export interface Inventory extends BaseEntity {
  itemId: UUID;
  locationId: UUID;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  unitCost: number;
  lastCountAt?: string;
}

export interface InventoryMovement {
  id: UUID;
  companyId: UUID;
  itemId: UUID;
  locationId: UUID;
  direction: 'IN' | 'OUT';
  quantity: number;
  unitCost: number;
  totalCost: number;
  referenceType: string;  // PURCHASE, SALES, ADJUSTMENT, TRANSFER, COUNT
  referenceId: UUID;
  postingDate: string;
  createdBy: UUID;
}

export interface InventoryAdjustmentRequest {
  itemId: UUID;
  locationId: UUID;
  quantity: number;      // positiv = tilgang, negativ = afgang
  reason: string;
}

export interface InventoryTransferRequest {
  itemId: UUID;
  fromLocationId: UUID;
  toLocationId: UUID;
  quantity: number;
}

export interface InventoryCountSession {
  id: UUID;
  locationId: UUID;
  status: 'OPEN' | 'CLOSED';
  lines: InventoryCountLine[];
  createdBy: UUID;
  createdAt: string;
}

export interface InventoryCountLine {
  itemId: UUID;
  expectedQuantity: number;
  countedQuantity: number;
  difference: number;
}
