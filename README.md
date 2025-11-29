# User Directory Application

A modern React + TypeScript application built with Material UI that displays random user data from the RandomUser API. The application features a listing page with pagination, filters, search functionality, and individual profile pages with Google Maps integration.

## Features

- **User Listing**: Display users in a responsive grid layout with pagination
- **Gender Filtering**: Filter users by gender with URL persistence
- **Search Functionality**: Search users by name, email, or location
- **User Profiles**: Detailed profile pages with complete user information
- **Nationality Flags**: Visual representation of user nationality
- **Filter Persistence**: Filters persist when navigating between pages

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Material UI (MUI)** - Component library and styling
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **@react-google-maps/api** - Google Maps integration

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Google Maps API key (for map functionality)

## Installation & Setup

### Step 1: Clone or navigate to the project directory

```bash
cd user-directory-app
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Set up environment variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Google Maps API key:

```
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

### Step 4: Run the development server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in the terminal).

### Step 5: Build for production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Step 6: Preview production build

```bash
npm run preview
```

## Project Structure

```
user-directory-app/
├── src/
│   ├── components/
│   │   ├── UserListing/
│   │   │   ├── UserListing.tsx          # Main listing component with pagination and filters
│   │   │   ├── UserCard.tsx             # Reusable user card component
│   │   │   ├── FilterBar.tsx            # Gender filter component
│   │   │   ├── SearchBar.tsx            # Search input component
│   │   │   └── PaginationControls.tsx   # Pagination component
│   │   ├── UserProfile/
│   │   │   ├── UserProfile.tsx          # Profile page component
│   │   │   ├── ProfileHeader.tsx        # Profile header with image and flag
│   │   │   ├── ProfileDetails.tsx       # User details section
│   │   └── common/
│   │       ├── LoadingSpinner.tsx       # Loading state component
│   │       └── ErrorMessage.tsx         # Error state component
│   ├── types/
│   │   └── user.ts                      # TypeScript type definitions
│   ├── hooks/
│   │   ├── useUsers.ts                  # Custom hook for fetching users
│   │   └── useDebounce.ts               # Debounce hook for search
│   ├── utils/
│   │   ├── api.ts                       # API client functions
│   │   └── constants.ts                 # App constants
│   ├── App.tsx                           # Main app component with routing
│   └── main.tsx                         # Entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Developer Notes

### Component Architecture

The application follows a component-based architecture with clear separation of concerns:

1. **Container Components** (`UserListing`, `UserProfile`): Manage state and data fetching
2. **Presentational Components** (`UserCard`, `ProfileHeader`, etc.): Focus on UI rendering
3. **Reusable Components** (`LoadingSpinner`, `ErrorMessage`): Shared across the application

### Type Safety

- All API responses are fully typed using TypeScript interfaces
- No `any` types are used anywhere in the codebase
- All functions have explicit return types
- Strict TypeScript configuration ensures type safety

### Performance Optimizations

1. **React.memo**: Applied to child components (`UserCard`, `SearchBar`, `FilterBar`, `PaginationControls`) to prevent unnecessary re-renders
2. **useMemo**: Used for expensive computations like filtering and pagination calculations
3. **useCallback**: Applied to event handlers passed to child components to maintain referential equality
4. **Debounced Search**: Search input is debounced (300ms) to reduce API calls and re-renders

### State Management

- **URL State**: Filters and pagination are stored in URL query parameters using React Router's `useSearchParams`
- **Local State**: Component-specific state managed with `useState`
- **Custom Hooks**: Data fetching logic abstracted into reusable hooks

### Search Functionality Approach

The search functionality is implemented as **client-side filtering** for the following reasons:

1. **Performance**: After initial fetch, filtering is instant without network latency
2. **User Experience**: Real-time search results as the user types
3. **Simplicity**: No need to manage server-side search parameters
4. **API Limitations**: The RandomUser API doesn't provide native search capabilities

**Implementation Details**:
- Search is performed across multiple fields: name (first, last), email, and location (city, state, country)
- Search is case-insensitive
- Debounced input (300ms) prevents excessive filtering operations
- Search query is stored in URL for persistence
- When search is active, pagination resets to page 1

**Trade-offs**:
- For very large datasets, server-side search would be more efficient
- Current approach works well for the typical 12-50 users per page from the API

### Filter Persistence

Filters persist across navigation using URL query parameters:
- Gender filter: `?gender=male` or `?gender=female`
- Page number: `?page=2`
- Search query: `?search=john`

When navigating to a profile and back, all filters are preserved in the URL.

### API Integration

- Uses the RandomUser API (`https://randomuser.me/api/`)
- Seed parameter ensures consistent results across requests
- Supports gender filtering via API query parameters
- Error handling with user-friendly error messages


### Nationality Flag Display

- Uses Unicode flag emojis based on country code
- Converts 2-letter country code to flag emoji using code points
- Displayed next to user name in profile header


