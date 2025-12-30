# Frontend Development Guide

This document provides all the information needed to build a React + TypeScript frontend application that connects to the Turvo Integration Backend API.

## Overview

The backend API provides endpoints for creating and listing loads (shipments) that integrate with Turvo's TMS system. The frontend should allow users to:
1. Create new loads with comprehensive field support
2. List loads with filtering and pagination
3. View load details

## API Base URL

The backend API runs on: `http://localhost:8080` (or your configured port)

## API Endpoints

### 1. Create Load

**Endpoint:** `POST /loads`

**Request Headers:**
```json
{
  "Content-Type": "application/json"
}
```

**Request Body:** See `examples/create_load_complete.json` for full example

**Response:** `201 Created`
```json
{
  "id": "1000306839",
  "createdAt": "2025-01-20T10:30:00Z"
}
```

**Error Responses:**
- `400 Bad Request` - Validation errors
- `500 Internal Server Error` - Server errors

### 2. List Loads

**Endpoint:** `GET /loads`

**Query Parameters:**
- `status` (string, optional) - Filter by status (e.g., "tendered", "covered", "delivered")
- `customerId` (string, optional) - Filter by customer ID
- `pickupDateSearchFrom` (datetime, optional) - Filter loads picking up from this date (RFC3339 format)
- `pickupDateSearchTo` (datetime, optional) - Filter loads picking up to this date (RFC3339 format)
- `page` (integer, optional) - Page number (default: 1, min: 1)
- `limit` (integer, optional) - Results per page (default: 20, min: 1, max: 100)
- `includeDetails` (string, optional) - Set to "true" or "1" to fetch detailed information for each load

**Example Request:**
```
GET /loads?status=tendered&page=1&limit=20&includeDetails=true
```

**Response:** `200 OK`
```json
{
  "data": [
    {
      "externalTMSLoadID": "1000306839",
      "freightLoadID": "FREIGHT-67890",
      "status": "tendered",
      "customer": {
        "externalTMSId": "1001",
        "name": "Acme Corporation",
        "addressLine1": "123 Main Street",
        "city": "New York",
        "state": "NY",
        "zipcode": "10001",
        "contact": "John Doe",
        "phone": "555-0100",
        "email": "john.doe@acme.com"
      },
      "pickup": {
        "name": "Warehouse Distribution Center",
        "city": "Newark",
        "state": "NJ",
        "readyTime": "2025-01-25T08:00:00Z",
        "apptTime": "2025-01-25T09:00:00Z",
        "timezone": "America/New_York"
      },
      "consignee": {
        "name": "Retail Store Location",
        "city": "Philadelphia",
        "state": "PA",
        "apptTime": "2025-01-26T14:00:00Z",
        "timezone": "America/New_York"
      },
      "carrier": {
        "name": "ABC Transport Inc.",
        "externalTMSId": "5001"
      },
      "poNums": "PO-001, PO-002",
      "totalWeight": 15000.5,
      "routeMiles": 95.5
    }
  ],
  "pagination": {
    "total": 50,
    "pages": 3,
    "page": 1,
    "limit": 20
  }
}
```

## TypeScript Types

### Load Model

```typescript
interface Load {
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

interface Customer {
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

interface BillTo {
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

interface Pickup {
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

interface Consignee {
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

interface Carrier {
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

interface RateData {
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

interface Specifications {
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

interface LoadCreateResponse {
  id: string;
  createdAt: string; // RFC3339 datetime
}

interface LoadListResponse {
  data: Load[];
  pagination: Pagination;
}

interface Pagination {
  total: number;
  pages: number;
  page: number;
  limit: number;
}

interface LoadFilters {
  status?: string;
  customerId?: string;
  pickupDateSearchFrom?: string; // RFC3339 datetime
  pickupDateSearchTo?: string; // RFC3339 datetime
  page?: number;
  limit?: number;
  includeDetails?: boolean;
}
```

## Status Values

The following status values are supported:

- `quote_active`
- `tendered`
- `covered`
- `dispatched`
- `at_pickup`
- `en_route`
- `at_delivery`
- `delivered`
- `ready_for_billing`
- `processing`
- `carrier_paid`
- `customer_paid`
- `completed`
- `canceled`
- `quote_inactive`
- `picked_up`
- `route_complete`
- `tender_offered`
- `tender_accepted`
- `tender_rejected`
- `draft`
- `shipment_ready`
- `acquiring_location`
- `customs_hold`
- `arrived`
- `available`
- `out_gated`
- `in_gated`
- `arriving_to_port`
- `berthing`
- `unloading`
- `ramped`
- `deramped`
- `departed`
- `held`
- `out_for_delivery`
- `in_transshipment`
- `on_hold`
- `interline`

## Validation Rules

### Required Fields for Create Load

1. **Customer:**
   - `customer.externalTMSId` (required)

2. **Pickup:**
   - `pickup.readyTime` OR `pickup.apptTime` (at least one required)
   - `pickup.city` + `pickup.state` OR `pickup.name` (at least one combination required)

3. **Consignee:**
   - `consignee.apptTime` (required)
   - `consignee.city` + `consignee.state` OR `consignee.name` (at least one combination required)

4. **Carrier (if provided):**
   - `carrier.externalTMSId` (required if carrier object is present)
   - Must be a valid integer string

### Validation Error Response Format

```json
{
  "error": "validation error: validation failed: [\"customer.externalTMSId is required\", \"pickup.readyTime or pickup.apptTime is required (for startDate)\"]"
}
```

## Example API Service Implementation

```typescript
// api/loadService.ts
const API_BASE_URL = 'http://localhost:8080';

export const loadService = {
  async createLoad(load: Load): Promise<LoadCreateResponse> {
    const response = await fetch(`${API_BASE_URL}/loads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(load),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to create load: ${errorText}`);
    }

    return response.json();
  },

  async getLoads(filters: LoadFilters): Promise<LoadListResponse> {
    const params = new URLSearchParams();
    
    if (filters.status) params.append('status', filters.status);
    if (filters.customerId) params.append('customerId', filters.customerId);
    if (filters.pickupDateSearchFrom) params.append('pickupDateSearchFrom', filters.pickupDateSearchFrom);
    if (filters.pickupDateSearchTo) params.append('pickupDateSearchTo', filters.pickupDateSearchTo);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.includeDetails) params.append('includeDetails', 'true');

    const response = await fetch(`${API_BASE_URL}/loads?${params.toString()}`);
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch loads: ${errorText}`);
    }

    return response.json();
  },
};
```

## UI Recommendations

### Create Load Form

1. **Form Sections:**
   - Basic Information (externalTMSLoadID, freightLoadID, status)
   - Customer Information (required fields highlighted)
   - BillTo Information (optional)
   - Pickup Information (required fields highlighted)
   - Consignee Information (required fields highlighted)
   - Carrier Information (optional, but if provided, externalTMSId required)
   - Rate Data (optional)
   - Specifications (optional)
   - Additional Fields (pallets, weight, route miles, etc.)

2. **Date/Time Inputs:**
   - Use datetime-local inputs or a date/time picker library
   - Convert to RFC3339 format before sending
   - Show timezone selector for pickup/consignee

3. **Validation:**
   - Real-time validation for required fields
   - Show validation errors clearly
   - Disable submit button until required fields are filled

4. **Address Inputs:**
   - For pickup/consignee, require either (city + state) OR name
   - Show helpful validation messages

### List Loads Page

1. **Filters:**
   - Status dropdown (use status values listed above)
   - Customer ID input
   - Pickup date range picker
   - Include Details toggle

2. **Table/List View:**
   - Display key fields: ID, status, customer name, pickup location, consignee location, dates
   - Make rows clickable to view details
   - Show pagination controls

3. **Pagination:**
   - Show current page, total pages, total records
   - Previous/Next buttons
   - Page size selector (1-100)

4. **Loading States:**
   - Show loading spinner while fetching
   - Show error messages if API calls fail

## Error Handling

Handle the following error scenarios:

1. **Validation Errors (400):**
   - Parse error message and display field-specific errors
   - Highlight invalid fields in the form

2. **Server Errors (500):**
   - Show generic error message
   - Log error details for debugging

3. **Network Errors:**
   - Show network error message
   - Provide retry option

## Testing Recommendations

1. **Unit Tests:**
   - Test API service functions
   - Test form validation logic
   - Test date/time formatting

2. **Integration Tests:**
   - Test create load flow with valid data
   - Test create load flow with validation errors
   - Test list loads with various filters
   - Test pagination

3. **E2E Tests:**
   - Full create load workflow
   - Full list loads workflow with filters

## Additional Resources

- See `examples/create_load_complete.json` for a complete example request body
- See `docs/FIELD_MAPPINGS.md` for detailed field mapping documentation
- See `STATUS_MAPPING.md` for status code mappings

## Notes

1. **Date Format:** All dates must be in RFC3339 format (e.g., "2025-01-25T08:00:00Z")
2. **Timezone:** Use timezone strings like "America/New_York" for pickup/consignee timezones
3. **PO Numbers:** Can be comma-separated string (e.g., "PO-001, PO-002, PO-003")
4. **Include Details:** When `includeDetails=true`, the API makes additional calls to fetch full details, which may take longer
5. **Carrier ExternalTMSId:** Must be a valid integer string if carrier is provided

