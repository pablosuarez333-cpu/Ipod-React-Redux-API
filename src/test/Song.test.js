import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";

import {
  Provider,
} from "react-redux";

import {
  configureStore,
} from "@reduxjs/toolkit";

import {
  MemoryRouter,
} from "react-router-dom";

import Song from "../components/Song";

import libraryReducer from "../state/slices/librarySlice";
import searchReducer from "../state/slices/searchSlice";

const song = {
  idAlbum: "123",
  strAlbum: "Parachutes",
  strArtist: "Coldplay",
  strAlbumThumb:
    "https://example.com/parachutes.jpg",
  intYearReleased: "2000",
};

function renderSong(library = []) {
  const store = configureStore({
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

  render(
    <Provider store={store}>
      <MemoryRouter>
        <Song song={song} />
      </MemoryRouter>
    </Provider>
  );

  return store;
}

describe("Song", () => {
  test("renderiza la información del álbum", () => {
    renderSong();

    expect(
      screen.getByText("Parachutes")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Coldplay")
    ).toBeInTheDocument();

    expect(
      screen.getByText("2000")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: "Ver detalles",
      })
    ).toHaveAttribute(
      "href",
      "/song/123"
    );
  });

  test("agrega la canción a la biblioteca", () => {
    const store = renderSong();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Agregar a mi biblioteca",
      })
    );

    expect(
      store.getState().library
    ).toHaveLength(1);

    expect(
      store.getState().library[0]
    ).toEqual({
      id: "123",
      title: "Parachutes",
      artist: "Coldplay",
      album: "Parachutes",
      image:
        "https://example.com/parachutes.jpg",
      year: "2000",
    });
  });

  test("muestra En mi biblioteca cuando ya existe", () => {
    renderSong([
      {
        id: "123",
        title: "Parachutes",
        artist: "Coldplay",
        album: "Parachutes",
        image:
          "https://example.com/parachutes.jpg",
        year: "2000",
      },
    ]);

    const button =
      screen.getByRole("button", {
        name: "En mi biblioteca",
      });

    expect(button).toBeDisabled();
  });
});