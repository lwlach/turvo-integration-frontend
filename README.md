# Turvo Integration Frontend

A React + TypeScript frontend application for managing loads (shipments) that integrate with Turvo's TMS system.

## Features

- **Create Loads**: Create new loads with comprehensive field support
- **List Loads**: View loads with filtering and pagination
  - Filter by status, customer ID, and pickup date range
  - Pagination support
  - Optional detailed view

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on `http://localhost:8080` (or configure via environment variable)

### Installation

1. Install dependencies:
```bash
npm install
```

2. (Optional) Configure API base URL:
   - Create a `.env` file in the root directory
   - Add: `REACT_APP_API_BASE_URL=http://localhost:8080`
   - Default is `http://localhost:8080`

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Usage

### Create Load

Navigate to the "Create Load" page to create a new load. Required fields:
- Customer External TMS ID
- Pickup: Either Ready Time or Appointment Time (at least one)
- Pickup: Either (City + State) or Name (at least one combination)
- Consignee: Appointment Time (required)
- Consignee: Either (City + State) or Name (at least one combination)
- Carrier: External TMS ID (required if carrier information is provided)

### List Loads

Navigate to the "List Loads" page to view and filter loads:
- Use filters to narrow down results by status, customer ID, or pickup date range
- Toggle "Include Details" to fetch detailed information for each load
- Use pagination controls to navigate through pages
- Adjust results per page (10, 20, 50, or 100)

## Project Structure

```
src/
  ├── api/
  │   └── loadService.ts      # API service for load operations
  ├── components/
  │   ├── CreateLoad.tsx      # Create load form component
  │   └── ListLoads.tsx       # List loads with filters component
  ├── types/
  │   └── index.ts            # TypeScript type definitions
  ├── App.tsx                 # Main app component with routing
  ├── App.css                 # App styles
  ├── index.tsx               # Entry point
  └── index.css               # Global styles
```

## API Integration

The app connects to the Turvo Integration Backend API. See `FRONTEND_DEVELOPMENT_GUIDE.md` for detailed API documentation.

## Development

- The app uses React Router for navigation
- All API calls are handled through the `loadService`
- Form validation follows the backend validation rules
- Date/time inputs are converted to RFC3339 format for API calls

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

