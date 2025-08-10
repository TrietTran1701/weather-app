# Layout Components Documentation

## Overview

The layout components provide consistent UI structure and styling across the weather app. All components are located in `src/components/layout/` and can be imported from the index file.

## Components

### Layout
The main layout wrapper that combines header, content, and footer.

```tsx
import { Layout } from '@/components/layout';

<Layout 
  showHeader={true} 
  showFooter={true}
  headerProps={{ showSearchButton: true }}
  footerProps={{ showLinks: true }}
>
  {/* Your content */}
</Layout>
```

**Props:**
- `children`: ReactNode - Content to render
- `showHeader`: boolean - Whether to show the header (default: true)
- `showFooter`: boolean - Whether to show the footer (default: true)
- `headerProps`: HeaderProps - Props to pass to the Header component
- `footerProps`: FooterProps - Props to pass to the Footer component
- `className`: string - Additional CSS classes

### Header
Sticky header with navigation and location display.

```tsx
import { Header } from '@/components/layout';

<Header 
  showSearchButton={true}
  showBackButton={false}
  title="Custom Title"
  onMenuClick={() => {}}
/>
```

**Props:**
- `showSearchButton`: boolean - Show search button (default: true)
- `showBackButton`: boolean - Show back button (default: false)
- `title`: string - Custom title (defaults to current location)
- `onMenuClick`: function - Menu click handler

### Container
Responsive container with configurable max-width.

```tsx
import { Container } from '@/components/layout';

<Container size="lg" className="custom-class">
  {/* Content */}
</Container>
```

**Props:**
- `children`: ReactNode - Content to render
- `size`: 'sm' | 'md' | 'lg' | 'xl' | 'full' - Container size (default: 'lg')
- `className`: string - Additional CSS classes
- `as`: React.JSX.IntrinsicElements - HTML element to render as (default: 'div')

### Section
Section wrapper with consistent spacing.

```tsx
import { Section } from '@/components/layout';

<Section spacing="lg" className="custom-class">
  {/* Content */}
</Section>
```

**Props:**
- `children`: ReactNode - Content to render
- `spacing`: 'none' | 'sm' | 'md' | 'lg' | 'xl' - Vertical spacing (default: 'md')
- `className`: string - Additional CSS classes
- `as`: React.JSX.IntrinsicElements - HTML element to render as (default: 'section')

### PageWrapper
Page wrapper with consistent layout structure.

```tsx
import { PageWrapper } from '@/components/layout';

<PageWrapper containerSize="lg" showContainer={true}>
  {/* Content */}
</PageWrapper>
```

**Props:**
- `children`: ReactNode - Content to render
- `containerSize`: 'sm' | 'md' | 'lg' | 'xl' | 'full' - Container size (default: 'lg')
- `showContainer`: boolean - Whether to wrap in Container (default: true)
- `className`: string - Additional CSS classes

### Navigation
Navigation component with active state handling.

```tsx
import { Navigation } from '@/components/layout';

<Navigation 
  variant="horizontal" 
  showIcons={true}
  className="custom-class"
/>
```

**Props:**
- `variant`: 'horizontal' | 'vertical' - Navigation direction (default: 'horizontal')
- `showIcons`: boolean - Show navigation icons (default: true)
- `className`: string - Additional CSS classes

### Footer
Footer component with links and branding.

```tsx
import { Footer } from '@/components/layout';

<Footer showLinks={true} className="custom-class" />
```

**Props:**
- `showLinks`: boolean - Show footer links (default: true)
- `className`: string - Additional CSS classes

## Usage Examples

### Basic Page Layout
```tsx
import { Layout, Section } from '@/components/layout';

export default function MyPage() {
  return (
    <Layout>
      <Section spacing="lg">
        <h1>My Page Content</h1>
        <p>This content will have consistent spacing and layout.</p>
      </Section>
    </Layout>
  );
}
```

### Custom Header
```tsx
import { Layout } from '@/components/layout';

export default function SearchPage() {
  return (
    <Layout 
      headerProps={{ 
        showBackButton: true, 
        title: 'Search Location',
        showSearchButton: false 
      }}
    >
      {/* Search content */}
    </Layout>
  );
}
```

### Responsive Container
```tsx
import { Container, Section } from '@/components/layout';

export default function ContentPage() {
  return (
    <Container size="md">
      <Section spacing="xl">
        <h1>Centered Content</h1>
        <p>This content is centered with responsive padding.</p>
      </Section>
    </Container>
  );
}
```

## Styling

All layout components use Tailwind CSS classes and follow the design system:

- **Spacing**: Consistent spacing scale (sm, md, lg, xl)
- **Colors**: Uses CSS variables from shadcn/ui theme
- **Typography**: Consistent font sizes and weights
- **Responsive**: Mobile-first responsive design
- **Accessibility**: Proper semantic HTML and ARIA labels

## Best Practices

1. **Always use Layout**: Wrap your pages with the Layout component for consistency
2. **Use Section for spacing**: Use Section component for consistent vertical spacing
3. **Responsive containers**: Use appropriate container sizes for your content
4. **Semantic HTML**: Use the `as` prop to render appropriate HTML elements
5. **Custom styling**: Use className prop for page-specific styling
6. **Consistent spacing**: Use the spacing prop instead of custom margins/padding

## Customization

You can customize the layout components by:

1. **Modifying the base components** in `src/components/layout/`
2. **Using className prop** for additional styling
3. **Extending the components** for specific use cases
4. **Updating the design tokens** in your Tailwind config

## File Structure

```
src/components/layout/
├── index.ts          # Export all components
├── layout.tsx        # Main layout wrapper
├── header.tsx        # Header component
├── navigation.tsx    # Navigation component
├── footer.tsx        # Footer component
├── container.tsx     # Container component
├── section.tsx       # Section component
└── page-wrapper.tsx  # Page wrapper component
``` 