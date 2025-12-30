export interface Load {
  externalTMSLoadID?: string;
  freightLoadID?: string;
  status?: string;
  customer?: Customer;
  billTo?: BillTo;
  pickup?: Pickup;
  consignee?: Consignee;
  carrier?: Carrier;
  rateData?: RateData;
  specifications?: Specifications;
  inPalletCount?: number;
  outPalletCount?: number;
  numCommodities?: number;
  totalWeight?: number;
  billableWeight?: number;
  poNums?: string;
  operator?: string;
  routeMiles?: number;
}

export interface Customer {
  externalTMSId: string; // Required
  name?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  zipcode?: string;
  country?: string;
  contact?: string;
  phone?: string;
  email?: string;
  refNumber?: string;
}

export interface BillTo {
  externalTMSId?: string;
  name?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  zipcode?: string;
  country?: string;
  contact?: string;
  phone?: string;
  email?: string;
}

export interface Pickup {
  externalTMSId?: string;
  name?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  zipcode?: string;
  country?: string;
  contact?: string;
  phone?: string;
  email?: string;
  businessHours?: string;
  refNumber?: string;
  readyTime?: string; // RFC3339 datetime - Required (or apptTime)
  apptTime?: string; // RFC3339 datetime - Required (or readyTime)
  apptNote?: string;
  timezone?: string;
  warehouseId?: string;
}

export interface Consignee {
  externalTMSId?: string;
  name?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  zipcode?: string;
  country?: string;
  contact?: string;
  phone?: string;
  email?: string;
  businessHours?: string;
  refNumber?: string;
  mustDeliver?: string;
  apptTime?: string; // RFC3339 datetime - Required
  apptNote?: string;
  timezone?: string;
  warehouseId?: string;
}

export interface Carrier {
  mcNumber?: string;
  dotNumber?: string;
  name?: string;
  phone?: string;
  dispatcher?: string;
  sealNumber?: string;
  scac?: string;
  firstDriverName?: string;
  firstDriverPhone?: string;
  secondDriverName?: string;
  secondDriverPhone?: string;
  email?: string;
  dispatchCity?: string;
  dispatchState?: string;
  externalTMSTruckId?: string;
  externalTMSTrailerId?: string;
  confirmationSentTime?: string; // RFC3339 datetime
  confirmationReceivedTime?: string; // RFC3339 datetime
  dispatchedTime?: string; // RFC3339 datetime
  expectedPickupTime?: string; // RFC3339 datetime
  pickupStart?: string; // RFC3339 datetime
  pickupEnd?: string; // RFC3339 datetime
  expectedDeliveryTime?: string; // RFC3339 datetime
  deliveryStart?: string; // RFC3339 datetime
  deliveryEnd?: string; // RFC3339 datetime
  signedBy?: string;
  externalTMSId?: string; // Required if carrier is provided
}

export interface RateData {
  customerRateType?: string;
  customerNumHours?: number;
  customerLhRateUsd?: number;
  fscPercent?: number;
  fscPerMile?: number;
  carrierRateType?: string;
  carrierNumHours?: number;
  carrierLhRateUsd?: number;
  carrierMaxRate?: number;
  netProfitUsd?: number;
  profitPercent?: number;
}

export interface Specifications {
  minTempFahrenheit?: number;
  maxTempFahrenheit?: number;
  liftgatePickup?: boolean;
  liftgateDelivery?: boolean;
  insidePickup?: boolean;
  insideDelivery?: boolean;
  tarps?: boolean;
  oversized?: boolean;
  hazmat?: boolean;
  straps?: boolean;
  permits?: boolean;
  escorts?: boolean;
  seal?: boolean;
  customBonded?: boolean;
  labor?: boolean;
}

export interface LoadCreateResponse {
  id: string;
  createdAt: string; // RFC3339 datetime
}

export interface LoadListResponse {
  data: Load[];
  pagination: Pagination;
}

export interface Pagination {
  total: number;
  pages: number;
  page: number;
  limit: number;
}

export interface LoadFilters {
  status?: string;
  customerId?: string;
  pickupDateSearchFrom?: string; // RFC3339 datetime
  pickupDateSearchTo?: string; // RFC3339 datetime
  page?: number;
  limit?: number;
  includeDetails?: boolean;
}

export const STATUS_VALUES = [
  'quote_active',
  'tendered',
  'covered',
  'dispatched',
  'at_pickup',
  'en_route',
  'at_delivery',
  'delivered',
  'ready_for_billing',
  'processing',
  'carrier_paid',
  'customer_paid',
  'completed',
  'canceled',
  'quote_inactive',
  'picked_up',
  'route_complete',
  'tender_offered',
  'tender_accepted',
  'tender_rejected',
  'draft',
  'shipment_ready',
  'acquiring_location',
  'customs_hold',
  'arrived',
  'available',
  'out_gated',
  'in_gated',
  'arriving_to_port',
  'berthing',
  'unloading',
  'ramped',
  'deramped',
  'departed',
  'held',
  'out_for_delivery',
  'in_transshipment',
  'on_hold',
  'interline',
] as const;

