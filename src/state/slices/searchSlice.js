import {
  createSlice,
} from "@reduxjs/toolkit";

import {
  fetchSongs,
} from "../thunks/fetchSongs";

const initialState = {
  artist: "Coldplay",
  results: [],
  loading: false,
  error: null,
};

const searchSlice = createSlice({
  name: "search",

  initialState,

  reducers: {
    setArtist: (state, action) => {
      state.artist = action.payload;
    },

    clearResults: (state) => {
      state.results = [];
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(
        fetchSongs.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        fetchSongs.fulfilled,
        (state, action) => {
          state.loading = false;
          state.results = action.payload;
          state.error = null;
        }
      )

      .addCase(
        fetchSongs.rejected,
        (state, action) => {
          state.loading = false;
          state.results = [];

          state.error =
            action.payload ||
            action.error?.message ||
            "No se pudieron obtener los resultados.";
        }
      );
  },
});

export const {
  setArtist,
  clearResults,
} = searchSlice.actions;

export default searchSlice.reducer;