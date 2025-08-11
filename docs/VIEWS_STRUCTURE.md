# Views Structure Documentation

## Overview

The application has been refactored to use a **views-based architecture** that separates concerns and improves code maintainability. Instead of having large, monolithic page components in the `src/app/` directory, the code has been split into smaller, focused components organized in the `src/views/` directory.

## Directory Structure

```
src/
├── app/                    # Next.js App Router pages (minimal)
│   ├── page.tsx           # Home page (orchestrates HomePage view)
│   ├── search/
│   │   └── page.tsx       # Search page (orchestrates SearchPage view)
│   ├── error.tsx          # Error page (orchestrates ErrorPage view)
│   ├── loading.tsx        # Loading page (orchestrates LoadingPage view)
│   └── ...
└── views/                 # View components (business logic)
    ├── home/              # Home page views
    │   ├── home-page.tsx
    │   ├── home-error-view.tsx
    │   ├── home-no-data-view.tsx
    │   ├── home-data-service.ts
    │   └── index.ts
    ├── search/            # Search page views
    │   ├── search-page.tsx
    │   ├── search-form.tsx
    │   ├── search-results.tsx
    │   ├── search-history.tsx
    │   ├── search-loading-view.tsx
    │   ├── search-actions.ts
    │   └── index.ts
    ├── error/             # Error page views
    │   ├── error-page.tsx
    │   └── index.ts
    ├── loading/           # Loading page views
    │   ├── loading-page.tsx
    │   └── index.ts
    └── index.ts           # Main views index
```

## Benefits of Views Architecture

### 1. **Separation of Concerns**
- **App Pages**: Handle routing and data fetching
- **Views**: Handle UI logic and component composition
- **Components**: Reusable UI elements
- **Services**: Business logic and data operations

### 2. **Improved Readability**
- Smaller, focused components
- Clear component responsibilities
- Easier to understand and maintain

### 3. **Better Testability**
- Isolated components can be tested independently
- Business logic separated from UI logic
- Easier to mock dependencies

### 4. **Enhanced Maintainability**
- Changes to UI logic don't affect routing
- Easier to refactor individual features
- Clear dependency boundaries

## View Components Breakdown

### Home Views (`src/views/home/`)

#### `home-page.tsx`
- **Purpose**: Main orchestrator for the home page
- **Responsibilities**: 
  - Conditionally render different views based on data state
  - Compose weather and forecast components
- **Props**: `currentWeather`, `forecast`, `error`

#### `home-error-view.tsx`
- **Purpose**: Display error states
- **Responsibilities**: Show error messages with retry functionality
- **Props**: `error`

#### `home-no-data-view.tsx`
- **Purpose**: Display when no weather data is available
- **Responsibilities**: Show message and link to search page
- **Props**: None

#### `home-data-service.ts`
- **Purpose**: Server-side data fetching logic
- **Responsibilities**: Fetch weather data from API
- **Exports**: `getHomeWeatherData()`, `HomeDataResult` type

### Search Views (`src/views/search/`)

#### `search-page.tsx`
- **Purpose**: Main orchestrator for the search page
- **Responsibilities**: 
  - Manage search state and effects
  - Compose search form, results, and history
- **State**: Query, search history, loading states

#### `search-form.tsx`
- **Purpose**: Search input and validation
- **Responsibilities**: 
  - Handle user input
  - Display validation errors
  - Trigger search actions
- **Props**: `query`, `setQuery`, `error`, `isLoading`, `onSearch`

#### `search-results.tsx`
- **Purpose**: Display search results
- **Responsibilities**: 
  - List found locations
  - Handle location selection
- **Props**: `results`, `onLocationSelect`

#### `search-history.tsx`
- **Purpose**: Display and manage search history
- **Responsibilities**: 
  - Show recent searches
  - Handle history selection and removal
- **Props**: `history`, `onHistorySelect`, `onRemoveHistory`

#### `search-loading-view.tsx`
- **Purpose**: Display loading states
- **Responsibilities**: Show loading spinner during searches
- **Props**: None

#### `search-actions.ts`
- **Purpose**: Search-related business logic
- **Responsibilities**: 
  - Perform API searches
  - Handle location selection
  - Manage search history
- **Exports**: `useSearchActions` hook

### Error Views (`src/views/error/`)

#### `error-page.tsx`
- **Purpose**: Display application errors
- **Responsibilities**: 
  - Show error messages
  - Provide retry and navigation options
- **Props**: `error`, `reset`

### Loading Views (`src/views/loading/`)

#### `loading-page.tsx`
- **Purpose**: Display loading states
- **Responsibilities**: Show loading spinner and message
- **Props**: None

## Usage Examples

### Home Page
```tsx
// src/app/page.tsx
import { HomePage, getHomeWeatherData } from '@/views/home';

export default async function Page() {
  const { current: currentWeather, forecast, error } = await getHomeWeatherData();
  
  return (
    <HomePage 
      currentWeather={currentWeather}
      forecast={forecast}
      error={error}
    />
  );
}
```

### Search Page
```tsx
// src/app/search/page.tsx
import { SearchPage } from '@/views/search';

export default function Page() {
  return <SearchPage />;
}
```

### Error Page
```tsx
// src/app/error.tsx
'use client';
import { ErrorPage } from '@/views/error';

export default function Error({ error, reset }) {
  return <ErrorPage error={error} reset={reset} />;
}
```

## Best Practices

### 1. **Component Composition**
- Use composition over inheritance
- Pass data down through props
- Keep components focused and single-purpose

### 2. **State Management**
- Use Zustand stores for global state
- Use local state for component-specific state
- Use custom hooks for complex logic

### 3. **Error Handling**
- Handle errors at the appropriate level
- Provide meaningful error messages
- Include retry mechanisms where appropriate

### 4. **Loading States**
- Show loading indicators for async operations
- Use skeleton loaders for better UX
- Handle loading states consistently

### 5. **TypeScript**
- Use proper TypeScript types
- Avoid `any` types
- Export types from index files

## Migration Guide

### From Monolithic to Views Architecture

1. **Identify Responsibilities**
   - Separate routing from business logic
   - Extract reusable components
   - Identify data fetching patterns

2. **Create View Structure**
   - Create appropriate view directories
   - Split large components into smaller ones
   - Create service files for data operations

3. **Update Imports**
   - Update app pages to use view components
   - Update component imports
   - Create index files for clean exports

4. **Test and Refactor**
   - Test each component individually
   - Refactor based on testing results
   - Ensure proper error handling

## Future Enhancements

### 1. **View-Specific Hooks**
- Create custom hooks for each view
- Encapsulate view-specific logic
- Improve reusability

### 2. **View Testing**
- Add comprehensive tests for each view
- Test error and loading states
- Test user interactions

### 3. **Performance Optimization**
- Implement lazy loading for views
- Add memoization where appropriate
- Optimize bundle splitting

### 4. **Accessibility**
- Ensure all views are accessible
- Add proper ARIA labels
- Test with screen readers

## Conclusion

The views architecture provides a clean, maintainable structure for the weather application. It separates concerns effectively, improves code readability, and makes the application easier to test and maintain. This structure can be extended to accommodate future features while maintaining the same level of organization and clarity. 