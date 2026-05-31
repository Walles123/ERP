export interface DashboardKpi {
  revenue: { current: number; previous: number; change: number };
  margin: { current: number; previous: number; change: number };
  inventoryValue: number;
  liquidity: number;
  overdueInvoices: number;
  openOrders: number;
}

export interface RevenueChartData {
  period: string;
  revenue: number;
  cost: number;
  margin: number;
}

export interface TopCustomer {
  customerId: string;
  customerName: string;
  revenue: number;
  percentage: number;
}

export interface InventoryTurnover {
  itemId: string;
  itemName: string;
  turnoverDays: number;
  quantity: number;
}

export interface SalesPipeline {
  stage: string;
  count: number;
  value: number;
}
