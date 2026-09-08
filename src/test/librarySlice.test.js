import reducer, {
  addSong,
  removeSong,
  clearLibrary,
} from "../state/slices/librarySlice";

const song = {
  id: "1",
  title: "Parachutes",
  artist: "Coldplay",
  album: "Parachutes",
};

describe("librarySlice", () => {
  test("agrega una canción", () => {
    const state = reducer(
      [],
      addSong(song)
    );

    expect(state).toEqual([song]);
  });

  test("no permite canciones duplicadas", () => {
    const state = reducer(
      [song],
      addSong(song)
    );

    expect(state).toHaveLength(1);
  });

  test("elimina una canción", () => {
    const state = reducer(
      [song],
      removeSong("1")
    );

    expect(state).toEqual([]);
  });

  test("limpia completamente la biblioteca", () => {
    const state = reducer(
      [song],
      clearLibrary()
    );

    expect(state).toEqual([]);
  });
});