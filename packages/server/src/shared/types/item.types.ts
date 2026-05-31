import { BaseEntity, SoftDeletable, UUID } from './common.types';

export type CostMethod = 'FIFO' | 'LIFO' | 'AVERAGE';

export interface Item extends BaseEntity, SoftDeletable {
  itemNo: string;
  name: string;
  name2?: string;
  description?: string;
  ean?: string;       // GTIN / EAN-13
  unitOfMeasure: string;  // STK, KG, M, L, etc.
  costMethod: CostMethod;
  unitCost: number;
  salesPrice: number;
  salesPriceInclVat: number;
  vatPercent: number;
  isPurchased: boolean;
  isSold: boolean;
  isInventory: boolean;
  imageUrl?: string;
}

export interface ItemVariant {
  id: UUID;
  itemId: UUID;
  variantCode: string;
  name: string;
  ean?: string;
  unitCost?: number;
  salesPrice?: number;
}

export interface CreateItemRequest {
  itemNo?: string;  // auto-genereret hvis tom
  name: string;
  name2?: string;
  description?: string;
  ean?: string;
  unitOfMeasure?: string;
  costMethod?: CostMethod;
  unitCost?: number;
  salesPrice?: number;
  vatPercent?: number;
  isPurchased?: boolean;
  isSold?: boolean;
  isInventory?: boolean;
}

export interface UpdateItemRequest {
  name?: string;
  name2?: string;
  description?: string;
  ean?: string;
  unitOfMeasure?: string;
  costMethod?: CostMethod;
  unitCost?: number;
  salesPrice?: number;
  vatPercent?: number;
  isPurchased?: boolean;
  isSold?: boolean;
  isInventory?: boolean;
}
