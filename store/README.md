# Redux Store Setup

This project uses Redux Toolkit for state management.

## Installation

Install the required packages:
```bash
npm install @reduxjs/toolkit react-redux
```

## Store Structure

- `store/index.ts` - Main store configuration
- `store/hooks.ts` - Typed hooks for TypeScript (`useAppDispatch`, `useAppSelector`)
- `store/slices/searchSlice.ts` - Search state management
- `store/slices/animeSlice.ts` - Anime details state management

## Usage Example

### In a Component:

```typescript
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setQuery, setResults, setLoading, setError } from '../store/slices/searchSlice';

function MyComponent() {
  const dispatch = useAppDispatch();
  const { query, results, isLoading, error } = useAppSelector((state) => state.search);

  const handleSearch = async () => {
    dispatch(setLoading(true));
    try {
      const data = await searchAnime(query);
      dispatch(setResults(data));
    } catch (err) {
      dispatch(setError(err.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    // Your component JSX
  );
}
```

## Available Actions

### Search Slice:
- `setQuery(query: string)` - Set search query
- `setResults(results: Anime[])` - Set search results
- `setLoading(loading: boolean)` - Set loading state
- `setError(error: string | null)` - Set error message
- `clearResults()` - Clear search results
- `resetSearch()` - Reset all search state

### Anime Slice:
- `setAnime(anime: AnimeFull | null)` - Set current anime
- `setLoading(loading: boolean)` - Set loading state
- `setError(error: string | null)` - Set error message
- `clearAnime()` - Clear current anime

