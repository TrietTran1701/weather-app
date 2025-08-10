# Component Documentation

## Overview

The Weather App uses a modular component architecture with shadcn/ui as the base component library.

## Component Structure

### UI Components (`src/components/ui/`)

Base components built with shadcn/ui:

#### Button
- **File**: `button.tsx`
- **Props**: Standard button props with variants (default, destructive, outline, secondary, ghost, link)
- **Usage**: Primary action buttons, navigation, form submissions

#### Input
- **File**: `input.tsx`
- **Props**: Standard input props
- **Usage**: Search forms, text input fields

#### Card
- **File**: `card.tsx`
- **Props**: Card, CardHeader, CardTitle, CardContent
- **Usage**: Content containers, weather displays

#### LoadingSpinner
- **File**: `loading-spinner.tsx`
- **Props**: `size` ('sm', 'md', 'lg'), `className`
- **Usage**: Loading states throughout the app

#### ErrorMessage
- **File**: `error-message.tsx`
- **Props**: `message`, `className`
- **Usage**: Error display with consistent styling

### Layout Components (`src/components/layout/`)

Layout-specific components (to be implemented):
- Header
- Navigation
- Footer

### Weather Components (`src/components/weather/`)

Weather-specific components (to be implemented):
- CurrentWeatherCard
- ForecastList
- ForecastItem
- WeatherIcon
- WindDirection

### Search Components (`src/components/search/`)

Search-specific components (to be implemented):
- SearchForm
- SearchHistory
- SearchHistoryItem

## Component Guidelines

### Naming Convention
- Use PascalCase for component names
- Use kebab-case for file names
- Prefix with component type when needed (e.g., `WeatherIcon`, `SearchForm`)

### Props Interface
```typescript
interface ComponentProps {
  // Required props
  requiredProp: string;
  
  // Optional props with defaults
  optionalProp?: string;
  
  // Event handlers
  onAction?: (data: any) => void;
  
  // Styling
  className?: string;
}
```

### Styling
- Use Tailwind CSS classes
- Leverage shadcn/ui design tokens
- Use `cn()` utility for conditional classes
- Follow responsive design principles

### State Management
- Use Zustand stores for global state
- Use React hooks for local state
- Implement proper loading and error states

### Accessibility
- Include proper ARIA labels
- Use semantic HTML elements
- Ensure keyboard navigation
- Provide alt text for images

## Custom Hooks

### useWeather
- **File**: `src/lib/hooks/use-weather.ts`
- **Purpose**: Manages weather data fetching and state
- **Returns**: Weather data, loading state, error state, refresh function

### useSearchHistory
- **File**: `src/lib/hooks/use-search-history.ts`
- **Purpose**: Manages search history in localStorage
- **Returns**: History data, add/remove functions

### useLocalStorage
- **File**: `src/lib/hooks/use-local-storage.ts`
- **Purpose**: Generic localStorage hook
- **Returns**: Stored value and setter function

### useDebounce
- **File**: `src/lib/hooks/use-debounce.ts`
- **Purpose**: Debounces input values
- **Returns**: Debounced value

## State Management

### Weather Store
- **File**: `src/lib/store/weather-store.ts`
- **State**: Current weather, forecast, location, loading, error, unit
- **Actions**: Set weather data, update location, handle errors

### Search Store
- **File**: `src/lib/store/search-store.ts`
- **State**: Search results, history, query, loading, error
- **Actions**: Search, manage history, handle errors

## Testing Components

### Test Structure
```typescript
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ComponentName } from './ComponentName';

describe('ComponentName', () => {
  it('renders correctly', () => {
    render(<ComponentName />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

### Mocking
- Use MSW for API mocking
- Mock Zustand stores when needed
- Mock localStorage for persistence tests

## Performance Considerations

### Optimization
- Use React.memo for expensive components
- Implement proper dependency arrays in useEffect
- Use useMemo and useCallback when appropriate
- Lazy load components when possible

### Bundle Size
- Import only needed components
- Use dynamic imports for large components
- Optimize images and assets

## Best Practices

1. **Single Responsibility**: Each component should have one clear purpose
2. **Composition**: Prefer composition over inheritance
3. **Props Interface**: Always define TypeScript interfaces for props
4. **Error Boundaries**: Implement error boundaries for critical components
5. **Loading States**: Always provide loading states for async operations
6. **Error Handling**: Implement proper error handling and user feedback
7. **Accessibility**: Follow WCAG guidelines
8. **Testing**: Write tests for all components
9. **Documentation**: Document complex components and their usage
10. **Performance**: Monitor and optimize performance regularly 