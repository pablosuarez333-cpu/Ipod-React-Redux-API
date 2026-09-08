import {
  render,
  screen,
  waitFor,
} from "@testing-library/react";

import {
  MemoryRouter,
  Routes,
  Route,
} from "react-router-dom";

import SongDetail from "../pages/SongDetail";

const album = {
  idAlbum: "12345",
  strAlbum: "Parachutes",
  strArtist: "Coldplay",
  strAlbumThumb:
    "https://example.com/parachutes.jpg",
  intYearReleased: "2000",
  strGenre: "Alternative Rock",
  strStyle: "Alternative",
  strDescriptionEN:
    "A test album description.",
};

function renderDetail() {
  return render(
    <MemoryRouter
      initialEntries={[
        "/song/12345",
      ]}
    >
      <Routes>
        <Route
          path="/song/:id"
          element={<SongDetail />}
        />
      </Routes>
    </MemoryRouter>
  );
}

describe("SongDetail", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("muestra estado de carga", () => {
    global.fetch = jest.fn(
      () => new Promise(() => {})
    );

    renderDetail();

    expect(
      screen.getByText("Cargando...")
    ).toBeInTheDocument();
  });

  test("renderiza los detalles del álbum", async () => {
    global.fetch = jest.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          album: [album],
        }),
      });

    renderDetail();

    await screen.findByText(
      "Parachutes"
    );

    expect(
      screen.getByText("Coldplay")
    ).toBeInTheDocument();

    expect(
      screen.getByText("2000")
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Alternative Rock"
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "A test album description."
      )
    ).toBeInTheDocument();
  });

  test("muestra error cuando falla la petición", async () => {
    global.fetch = jest.fn()
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

    renderDetail();

    await waitFor(() => {
      expect(
        screen.getByText(
          "Error HTTP: 500"
        )
      ).toBeInTheDocument();
    });
  });

  test("muestra error cuando no existe el álbum", async () => {
    global.fetch = jest.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          album: [],
        }),
      });

    renderDetail();

    await waitFor(() => {
      expect(
        screen.getByText(
          "No se encontró información del álbum."
        )
      ).toBeInTheDocument();
    });
  });
});