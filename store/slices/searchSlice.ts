import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Anime } from '../../services/jikanService';

interface SearchState {
  query: string;
  results: Anime[];
  isLoading: boolean;
  error: string | null;
  hasSearched: boolean;
}

const initialState: SearchState = {
  query: '',
  results: [],
  isLoading: false,
  error: null,
  hasSearched: false,
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    setResults: (state, action: PayloadAction<Anime[]>) => {
      state.results = action.payload;
      state.hasSearched = true;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearResults: (state) => {
      state.results = [];
      state.hasSearched = false;
      state.error = null;
    },
    resetSearch: (state) => {
      state.query = '';
      state.results = [];
      state.isLoading = false;
      state.error = null;
      state.hasSearched = false;
    },
  },
});

export const { setQuery, setResults, setLoading, setError, clearResults, resetSearch } = searchSlice.actions;
export default searchSlice.reducer;

