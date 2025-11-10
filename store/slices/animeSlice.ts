import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AnimeFull } from '../../services/jikanService';

interface AnimeState {
  currentAnime: AnimeFull | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AnimeState = {
  currentAnime: null,
  isLoading: false,
  error: null,
};

const animeSlice = createSlice({
  name: 'anime',
  initialState,
  reducers: {
    setAnime: (state, action: PayloadAction<AnimeFull | null>) => {
      state.currentAnime = action.payload;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearAnime: (state) => {
      state.currentAnime = null;
      state.error = null;
    },
  },
});

export const { setAnime, setLoading, setError, clearAnime } = animeSlice.actions;
export default animeSlice.reducer;

