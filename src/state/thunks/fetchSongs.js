import {
  createAsyncThunk,
} from "@reduxjs/toolkit";

export const fetchSongs =
  createAsyncThunk(
    "search/fetchSongs",

    async (
      artist,
      { rejectWithValue }
    ) => {
      const searchArtist =
        typeof artist === "string"
          ? artist.trim()
          : "";

      if (!searchArtist) {
        return rejectWithValue(
          "Debes ingresar un artista."
        );
      }

      try {
        const url =
          `/audiodb/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(
            searchArtist
          )}`;

        const response =
          await fetch(url);

        if (!response.ok) {
          throw new Error(
            `Error HTTP: ${response.status}`
          );
        }

        const data =
          await response.json();

        if (
          !data ||
          !Array.isArray(data.album)
        ) {
          return [];
        }

        return data.album;
      } catch (error) {
        return rejectWithValue(
          error instanceof Error
            ? error.message
            : "No fue posible conectarse con la API."
        );
      }
    }
  );