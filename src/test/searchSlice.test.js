import reducer, {
  setArtist,
  clearResults,
} from "../state/slices/searchSlice";

import {
  fetchSongs,
} from "../state/thunks/fetchSongs";

describe("searchSlice", () => {
  const initialState = {
    artist: "Coldplay",
    results: [],
    loading: false,
    error: null,
  };

  test("actualiza el artista", () => {
    const state = reducer(
      initialState,
      setArtist("Metallica")
    );

    expect(state.artist).toBe("Metallica");
  });

  test("limpia los resultados y errores", () => {
    const state = reducer(
      {
        artist: "Coldplay",
        results: [
          {
            idAlbum: "1",
          },
        ],
        loading: false,
        error: "Error",
      },
      clearResults()
    );

    expect(state.results).toEqual([]);
    expect(state.error).toBeNull();
  });

  test("maneja fetchSongs.pending", () => {
    const state = reducer(
      initialState,
      {
        type: fetchSongs.pending.type,
      }
    );

    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  test("maneja fetchSongs.fulfilled", () => {
    const results = [
      {
        idAlbum: "1",
        strAlbum: "Parachutes",
      },
    ];

    const state = reducer(
      {
        ...initialState,
        loading: true,
      },
      {
        type: fetchSongs.fulfilled.type,
        payload: results,
      }
    );

    expect(state.loading).toBe(false);
    expect(state.results).toEqual(results);
    expect(state.error).toBeNull();
  });

  test("maneja fetchSongs.rejected", () => {
    const state = reducer(
      {
        ...initialState,
        loading: true,
      },
      {
        type: fetchSongs.rejected.type,
        payload: "Error HTTP: 500",
      }
    );

    expect(state.loading).toBe(false);
    expect(state.results).toEqual([]);
    expect(state.error).toBe("Error HTTP: 500");
  });
});