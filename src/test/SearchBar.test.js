import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";

import { Provider } from "react-redux";

import { configureStore } from "@reduxjs/toolkit";

import searchReducer from "../state/slices/searchSlice";
import libraryReducer from "../state/slices/librarySlice";

import SearchBar from "../components/SearchBar";

function createTestStore(preloadedState) {
  return configureStore({
    reducer: {
      search: searchReducer,
      library: libraryReducer,
    },
    preloadedState,
  });
}

const createInitialState = () => ({
  search: {
    artist: "Coldplay",
    results: [],
    loading: false,
    error: null,
  },
  library: [],
});

describe("SearchBar", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renderiza el input y el botón Buscar", () => {
    const store = createTestStore(
      createInitialState()
    );

    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    expect(
      screen.getByRole("textbox", {
        name: "Buscar artista",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Buscar",
      })
    ).toBeInTheDocument();
  });

  test("permite escribir un artista", () => {
    const store = createTestStore(
      createInitialState()
    );

    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const input =
      screen.getByRole("textbox", {
        name: "Buscar artista",
      });

    fireEvent.change(input, {
      target: {
        value: "Muse",
      },
    });

    expect(input).toHaveValue("Muse");
  });

  test("ejecuta la búsqueda al enviar el formulario", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        album: [
          {
            idAlbum: "123",
            strAlbum: "Origin of Symmetry",
            strArtist: "Muse",
            strAlbumThumb:
              "https://example.com/image.jpg",
            intYearReleased: "2001",
          },
        ],
      }),
    });

    const store = createTestStore(
      createInitialState()
    );

    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const input =
      screen.getByRole("textbox", {
        name: "Buscar artista",
      });

    fireEvent.change(input, {
      target: {
        value: "Muse",
      },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Buscar",
      })
    );

    expect(
      store.getState().search.artist
    ).toBe("Muse");

    await waitFor(() => {
      expect(
        store.getState().search.results
      ).toHaveLength(1);
    });

    expect(
      store.getState().search.results[0].strAlbum
    ).toBe("Origin of Symmetry");

    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  test("no ejecuta una búsqueda cuando el input está vacío", () => {
    const store = createTestStore(
      createInitialState()
    );

    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const input =
      screen.getByRole("textbox", {
        name: "Buscar artista",
      });

    fireEvent.change(input, {
      target: {
        value: "   ",
      },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Buscar",
      })
    );

    expect(global.fetch).not.toHaveBeenCalled();

    expect(
      store.getState().search.artist
    ).toBe("Coldplay");
  });

  test("deshabilita el botón mientras carga", () => {
    const store = createTestStore({
      search: {
        artist: "Coldplay",
        results: [],
        loading: true,
        error: null,
      },
      library: [],
    });

    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const button =
      screen.getByRole("button", {
        name: "Buscando...",
      });

    expect(button).toBeDisabled();
  });
});