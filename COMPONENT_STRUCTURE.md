# Component Structure

## Overview
The app has been refactored into separate, reusable components for better maintainability.

## Component Hierarchy

```
App.tsx (Main Router)
├── SearchPage.tsx (Search functionality)
│   ├── AnimeCard.tsx (Individual anime card)
│   │   └── StarIcon.tsx (Star rating icon)
│   ├── LoadingSpinner.tsx (Loading state)
│   └── ErrorMessage.tsx (Error display)
└── DetailPage.tsx (Anime details)
    ├── StarIcon.tsx (Star rating icon)
    ├── LoadingSpinner.tsx (Loading state)
    └── ErrorMessage.tsx (Error display)
```

## Components

### Pages
- **SearchPage.tsx** - Main search interface with form and results grid
- **DetailPage.tsx** - Detailed anime information with trailer

### UI Components
- **AnimeCard.tsx** - Card component for displaying anime in search results
- **StarIcon.tsx** - Reusable star icon for ratings
- **LoadingSpinner.tsx** - Loading indicator
- **ErrorMessage.tsx** - Error display component

## Key Fixes

### Trailer Preview Issue
The trailer wasn't showing because the Tailwind CDN doesn't include the `aspect-w-*` and `aspect-h-*` utilities. 

**Solution:** Replaced with inline style using `paddingBottom: '56.25%'` (16:9 aspect ratio) with absolute positioning:

```tsx
<div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
  <iframe 
    className="absolute top-0 left-0 w-full h-full rounded-lg shadow-md"
    // ... other props
  />
</div>
```

This creates a responsive 16:9 container that works with any Tailwind setup.
