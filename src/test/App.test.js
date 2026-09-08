import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";

import {
  Provider,
} from "react-redux";

import {
  configureStore,
} from "@reduxjs/toolkit";

import {
  BrowserRouter,
} from "react-router-dom";

import App from "../App";

import libraryReducer from "../state/slices/librarySlice";
import searchReducer from "../state/slices/searchSlice";

function createAppStore() {
  return configureStore({
    reducer: {
      library: libraryReducer,
      search: searchReducer,
    },

    preloadedState: {
      library: [],
      search: {
        artist: "",
        results: [],
        loading: false,
        error: null,
      },
    },
  });
}

describe("App - integración", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renderiza los componentes principales", () => {
    const store = createAppStore();

    render(
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    );

    expect(
      screen.getByText("iPod Playlist")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Buscar música")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Mi biblioteca")
    ).toBeInTheDocument();
  });

  test("realiza una búsqueda y agrega una canción a la biblioteca", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,

      json: async () => ({
        album: [
          {
            idAlbum: "123",
            strAlbum: "Parachutes",
            strArtist: "Coldplay",
            strAlbumThumb:
              "https://example.com/parachutes.jpg",
            intYearReleased: "2000",
          },
        ],
      }),
    });

    const store = createAppStore();

    render(
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    );

    const input =
      screen.getByRole("textbox", {
        name: "Buscar artista",
      });

    fireEvent.change(input, {
      target: {
        value: "Coldplay",
      },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Buscar",
      })
    );

    await screen.findByText(
      "Parachutes"
    );

    const addButton =
      screen.getByRole("button", {
        name: "Agregar a mi biblioteca",
      });

    fireEvent.click(addButton);

    await waitFor(() => {
      expect(
        screen.getByRole("button", {
          name: "En mi biblioteca",
        })
      ).toBeInTheDocument();
    });

    expect(
      screen.getByText(
        "1 elemento"
      )
    ).toBeInTheDocument();

    expect(
      screen.getAllByText("Parachutes")
    ).toHaveLength(2);

    expect(
      store.getState().library
    ).toHaveLength(1);
  });
});