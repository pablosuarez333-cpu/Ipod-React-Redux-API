import {
  fetchSongs,
} from "../state/thunks/fetchSongs";

describe("fetchSongs", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("obtiene correctamente los álbumes", async () => {
    global.fetch = jest.fn()
      .mockResolvedValueOnce({
        ok: true,

        json: async () => ({
          album: [
            {
              idAlbum: "1",
              strAlbum: "Parachutes",
            },
          ],
        }),
      });

    const dispatch = jest.fn();

    const result =
      await fetchSongs("Coldplay")(
        dispatch,
        () => ({})
      );

    expect(
      global.fetch
    ).toHaveBeenCalledTimes(1);

    expect(
      result.type
    ).toBe("search/fetchSongs/fulfilled");

    expect(
      result.payload
    ).toEqual([
      {
        idAlbum: "1",
        strAlbum: "Parachutes",
      },
    ]);
  });

  test("rechaza una búsqueda vacía", async () => {
    const dispatch = jest.fn();

    const result =
      await fetchSongs("   ")(
        dispatch,
        () => ({})
      );

    expect(
      result.type
    ).toBe("search/fetchSongs/rejected");

    expect(
      result.payload
    ).toBe(
      "Debes ingresar un artista."
    );
  });

  test("rechaza errores HTTP", async () => {
    global.fetch = jest.fn()
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

    const dispatch = jest.fn();

    const result =
      await fetchSongs("Coldplay")(
        dispatch,
        () => ({})
      );

    expect(
      result.type
    ).toBe("search/fetchSongs/rejected");

    expect(
      result.payload
    ).toBe("Error HTTP: 500");
  });

  test("devuelve lista vacía cuando la API no contiene album", async () => {
    global.fetch = jest.fn()
      .mockResolvedValueOnce({
        ok: true,

        json: async () => ({
          album: null,
        }),
      });

    const dispatch = jest.fn();

    const result =
      await fetchSongs("Coldplay")(
        dispatch,
        () => ({})
      );

    expect(
      result.type
    ).toBe("search/fetchSongs/fulfilled");

    expect(
      result.payload
    ).toEqual([]);
  });


  test("rechaza un artista que no es una cadena", async () => {
    const dispatch = jest.fn();

    const result =
      await fetchSongs(null)(
        dispatch,
        () => ({})
      );

    expect(result.type).toBe(
      "search/fetchSongs/rejected"
    );

    expect(result.payload).toBe(
      "Debes ingresar un artista."
    );

    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("rechaza errores de red", async () => {
    global.fetch = jest.fn()
      .mockRejectedValueOnce(
        new Error("Failed to fetch")
      );

    const dispatch = jest.fn();

    const result =
      await fetchSongs("Coldplay")(
        dispatch,
        () => ({})
      );

    expect(result.type).toBe(
      "search/fetchSongs/rejected"
    );

    expect(result.payload).toBe(
      "Failed to fetch"
    );
  });
});