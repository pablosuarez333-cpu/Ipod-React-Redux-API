import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";

import { Provider } from "react-redux";

import {
  configureStore,
} from "@reduxjs/toolkit";

import {
  MemoryRouter,
} from "react-router-dom";

import libraryReducer from "../state/slices/librarySlice";
import searchReducer from "../state/slices/searchSlice";

import Library from "../components/Library";

function createStore(library = []) {
  return configureStore({
    reducer: {
      library: libraryReducer,
      search: searchReducer,
    },

    preloadedState: {
      library,
      search: {
        artist: "",
        results: [],
        loading: false,
        error: null,
      },
    },
  });
}

const songs = [
  {
    id: "1",
    title: "Parachutes",
    artist: "Coldplay",
    album: "Parachutes",
    image:
      "https://example.com/parachutes.jpg",
    year: "2000",
  },
  {
    id: "2",
    title: "A Rush of Blood to the Head",
    artist: "Coldplay",
    album:
      "A Rush of Blood to the Head",
    image:
      "https://example.com/rush.jpg",
    year: "2002",
  },
];

describe("Library", () => {
  test("muestra el mensaje cuando la biblioteca está vacía", () => {
    const store = createStore();

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Library />
        </MemoryRouter>
      </Provider>
    );

    expect(
      screen.getByText(
        "Todavía no has agregado música a tu biblioteca."
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText("0 elementos")
    ).toBeInTheDocument();
  });

  test("renderiza las canciones de la biblioteca", () => {
    const store = createStore(songs);

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Library />
        </MemoryRouter>
      </Provider>
    );

    expect(
      screen.getByText("Parachutes")
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "A Rush of Blood to the Head"
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText("2 elementos")
    ).toBeInTheDocument();

    expect(
      screen.getAllByRole("button", {
        name: "Eliminar",
      })
    ).toHaveLength(2);
  });

  test("elimina una canción de la biblioteca", () => {
    const store = createStore(songs);

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Library />
        </MemoryRouter>
      </Provider>
    );

    const removeButtons =
      screen.getAllByRole("button", {
        name: "Eliminar",
      });

    fireEvent.click(removeButtons[0]);

    expect(
      screen.queryByText("Parachutes")
    ).not.toBeInTheDocument();

    expect(
      screen.getByText(
        "A Rush of Blood to the Head"
      )
    ).toBeInTheDocument();

    expect(
      store.getState().library
    ).toHaveLength(1);
  });
});