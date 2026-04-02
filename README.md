# Finance Site

A responsive finance dashboard UI built to demonstrate frontend design, state handling, data presentation, and basic role-based interactions.

This project was created as a frontend assignment submission for a Finance Dashboard UI. It focuses on clean layout, intuitive interactions, chart-based summaries, and practical client-side state management using mock data.

## Project Overview

The dashboard helps users quickly understand their financial activity through:

- Summary cards for total balance, income, and expenses
- A balance trend chart for time-based visualization
- A spending breakdown chart for category-based analysis
- A searchable and filterable transactions table
- A simple role switcher to simulate `Admin` and `Viewer` experiences
- Quick insights derived from transaction data
- Dark mode and light mode support
- Local storage persistence for theme and transactions

## Assignment Mapping

This implementation aligns with the assignment requirements in the following ways:

### 1. Dashboard Overview

- Displays summary cards for total balance, monthly income, and monthly expenses
- Includes a balance trend area chart
- Includes a spending breakdown pie chart

### 2. Transactions Section

- Shows transaction date, amount, category, type, and description
- Supports search by description or category
- Supports filtering by `all`, `income`, and `expense`
- Orders transactions by latest date first

### 3. Basic Role-Based UI

- `Viewer` can inspect the dashboard and transactions
- `Admin` can add and delete transactions
- Role can be switched directly from the UI for demonstration

### 4. Insights Section

- Highlights top expense category
- Shows average expense value
- Displays total number of tracked transactions

### 5. State Management

The app uses React state and derived memoized values for:

- Transactions data
- Search input
- Transaction type filter
- Active role
- Active navigation tab
- Sidebar and modal visibility
- Theme preference

### 6. UI and UX Expectations

- Responsive layout for desktop and mobile
- Graceful handling of empty transaction and empty expense states
- Clean card-based interface with clear visual hierarchy
- Light and dark theme support with a blue background treatment

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Recharts
- Motion
- date-fns

## Features

- Responsive sidebar and mobile overlay navigation
- Finance summary cards
- Trend and category charts
- Search and filtering for transactions
- Add transaction modal for admin users
- Role toggle between admin and viewer
- Local storage persistence
- Dark/light theme toggle
- Rupee currency formatting throughout the UI

## Project Structure

```text
src/
  App.tsx          Main dashboard UI and interaction logic
  index.css        Global styles, theme setup, and base styling
  main.tsx         Application entry point
  mockData.ts      Mock transaction dataset
  types.ts         Shared TypeScript types
  lib/utils.ts     Utility helpers including currency formatting
```

## Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm

### Installation

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

The app runs on:

- `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Type Check

```bash
npm run lint
```

## Design Decisions

- A card-based dashboard layout was used to keep the interface approachable and scannable
- Blue gradients were chosen for the background to give the UI a more polished finance-product feel
- Role switching is intentionally simple and frontend-only to demonstrate conditional UI behavior without backend complexity
- Local storage was used to preserve transaction changes and theme selection across refreshes
- Recharts was used to visualize both time-based and category-based financial patterns with minimal setup

## Notes and Assumptions

- This project uses mock transaction data and does not require a backend
- Role-based access is simulated on the frontend only
- Editing is visually represented in the UI, while add and delete are the currently functional transaction actions
- Currency is displayed in Indian Rupees (`INR`)

## Possible Future Improvements

- Edit transaction workflow
- Export transactions as CSV or JSON
- More advanced filtering by date and category
- Monthly comparisons with richer analytics
- Modular component extraction for larger-scale reuse
- API-backed persistence

## Submission Summary

This project is intended to showcase:

- Frontend component composition
- Practical state management
- Responsive UI implementation
- Dashboard data visualization
- Clean interaction design
- Clear alignment with the Finance Dashboard UI assignment requirements
