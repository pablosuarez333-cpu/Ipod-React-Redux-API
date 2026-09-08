import React from "react";
import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";

import SearchResults from "../components/SearchResults";
import searchReducer from "../state/slices/searchSlice";
import libraryReducer from "../state/slices/librarySlice";

const createTestStore = (searchState = {}) => {
  return configureStore({
    reducer: {
      search: searchReducer,
      library: libraryReducer,
    },

    preloadedState: {
      search: {
        artist: "",
        results: [],
        loading: false,
        error: null,
        ...searchState,
      },

      library: [],
    },
  });
};

const renderSearchResults = (searchState = {}) => {
  const store = createTestStore(searchState);

  const result = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/"]}>
        <SearchResults />
      </MemoryRouter>
    </Provider>
  );

  return {
    ...result,
    store,
  };
};

describe("SearchResults", () => {
  test("muestra el mensaje inicial cuando no hay artista", () => {
    renderSearchResults({
      artist: "",
      results: [],
      loading: false,
      error: null,
    });

    expect(
      screen.getByText(
        "Busca un artista para comenzar."
      )
    ).toBeInTheDocument();
  });

  test("muestra el indicador de carga", () => {
    renderSearchResults({
      artist: "Muse",
      results: [],
      loading: true,
      error: null,
    });

    expect(
      screen.getByText(
        "Cargando resultados..."
      )
    ).toBeInTheDocument();
  });

  test("muestra el mensaje de error", () => {
    renderSearchResults({
      artist: "Muse",
      results: [],
      loading: false,
      error:
        "No fue posible obtener los resultados.",
    });

    expect(
      screen.getByText(
        /Hubo un problema al cargar los datos\./i
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "No fue posible obtener los resultados."
      )
    ).toBeInTheDocument();
  });

  test("muestra un mensaje cuando no existen resultados", () => {
    renderSearchResults({
      artist: "Muse",
      results: [],
      loading: false,
      error: null,
    });

    expect(
      screen.getByText(
        'No se encontraron resultados para "Muse".'
      )
    ).toBeInTheDocument();
  });

  test("renderiza los resultados encontrados", () => {
    const results = [
      {
        idAlbum: "1",
        strAlbum: "Origin of Symmetry",
        strArtist: "Muse",
        strAlbumThumb:
          "https://www.theaudiodb.com/images/media/album/thumb/origin.jpg",
        intYearReleased: "2001",
      },

      {
        idAlbum: "2",
        strAlbum: "Absolution",
        strArtist: "Muse",
        strAlbumThumb:
          "https://www.theaudiodb.com/images/media/album/thumb/absolution.jpg",
        intYearReleased: "2003",
      },
    ];

    renderSearchResults({
      artist: "Muse",
      results,
      loading: false,
      error: null,
    });

    expect(
      screen.getByRole("heading", {
        name: 'Resultados para "Muse"',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Origin of Symmetry"
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText("Absolution")
    ).toBeInTheDocument();

    expect(
      screen.getAllByText("Muse")
    ).toHaveLength(2);

    expect(
      screen.getByText("2001")
    ).toBeInTheDocument();

    expect(
      screen.getByText("2003")
    ).toBeInTheDocument();
  });

  test("los resultados contienen enlaces a sus detalles", () => {
    const results = [
      {
        idAlbum: "1",
        strAlbum: "Origin of Symmetry",
        strArtist: "Muse",
        strAlbumThumb:
          "https://www.theaudiodb.com/images/media/album/thumb/origin.jpg",
        intYearReleased: "2001",
      },

      {
        idAlbum: "2",
        strAlbum: "Absolution",
        strArtist: "Muse",
        strAlbumThumb:
          "https://www.theaudiodb.com/images/media/album/thumb/absolution.jpg",
        intYearReleased: "2003",
      },
    ];

    renderSearchResults({
      artist: "Muse",
      results,
      loading: false,
      error: null,
    });

    const detailLinks =
      screen.getAllByRole("link", {
        name: "Ver detalles",
      });

    expect(detailLinks).toHaveLength(2);

    expect(
      detailLinks[0]
    ).toHaveAttribute(
      "href",
      "/song/1"
    );

    expect(
      detailLinks[1]
    ).toHaveAttribute(
      "href",
      "/song/2"
    );
  });

  test("permite agregar un resultado a la biblioteca", () => {
    const results = [
      {
        idAlbum: "1",
        strAlbum: "Origin of Symmetry",
        strArtist: "Muse",
        strAlbumThumb:
          "https://www.theaudiodb.com/images/media/album/thumb/origin.jpg",
        intYearReleased: "2001",
      },
    ];

    const { store } =
      renderSearchResults({
        artist: "Muse",
        results,
        loading: false,
        error: null,
      });

    const addButton =
      screen.getByRole("button", {
        name:
          "Agregar a mi biblioteca",
      });

    fireEvent.click(addButton);

    const library =
      store.getState().library;

    expect(library).toHaveLength(1);

    expect(library[0]).toEqual({
      id: "1",
      title: "Origin of Symmetry",
      artist: "Muse",
      album: "Origin of Symmetry",
      image:
        "https://www.theaudiodb.com/images/media/album/thumb/origin.jpg",
      year: "2001",
    });
  });

  test("deshabilita el botón después de agregar el álbum", () => {
    const results = [
      {
        idAlbum: "1",
        strAlbum: "Origin of Symmetry",
        strArtist: "Muse",
        strAlbumThumb:
          "https://www.theaudiodb.com/images/media/album/thumb/origin.jpg",
        intYearReleased: "2001",
      },
    ];

    renderSearchResults({
      artist: "Muse",
      results,
      loading: false,
      error: null,
    });

    const addButton =
      screen.getByRole("button", {
        name:
          "Agregar a mi biblioteca",
      });

    fireEvent.click(addButton);

    const addedButton =
      screen.getByRole("button", {
        name: "En mi biblioteca",
      });

    expect(
      addedButton
    ).toBeDisabled();
  });

  test("no muestra resultados mientras está cargando", () => {
    const results = [
      {
        idAlbum: "1",
        strAlbum: "Origin of Symmetry",
        strArtist: "Muse",
        strAlbumThumb:
          "https://www.theaudiodb.com/images/media/album/thumb/origin.jpg",
        intYearReleased: "2001",
      },
    ];

    renderSearchResults({
      artist: "Muse",
      results,
      loading: true,
      error: null,
    });

    expect(
      screen.queryByText(
        "Origin of Symmetry"
      )
    ).not.toBeInTheDocument();

    expect(
      screen.getByText(
        "Cargando resultados..."
      )
    ).toBeInTheDocument();
  });

  test("muestra año desconocido cuando el resultado no contiene año", () => {
    const results = [
      {
        idAlbum: "1",
        strAlbum: "Unknown Album",
        strArtist: "Unknown Artist",
        strAlbumThumb:
          "https://www.theaudiodb.com/images/media/album/thumb/unknown.jpg",
        intYearReleased: null,
      },
    ];

    renderSearchResults({
      artist: "Unknown Artist",
      results,
      loading: false,
      error: null,
    });

    expect(
      screen.getByText(
        "Año desconocido"
      )
    ).toBeInTheDocument();
  });
});