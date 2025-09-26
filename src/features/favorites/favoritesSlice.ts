import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface Favorite {
  id: number;
  title: string;
}

interface FavoritesState {
  items: Favorite[];
}

const initialState: FavoritesState = {
  items: [],
};

export const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Favorite>) => {
      state.items.push(action.payload);
    },
    removeFavorite: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((fav) => fav.id !== action.payload);
    },

    clearFavorites: (state) => {
      state.items = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { addFavorite, removeFavorite, clearFavorites } =
  favoritesSlice.actions;

export default favoritesSlice.reducer;
