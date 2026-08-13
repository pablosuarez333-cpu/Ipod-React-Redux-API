import { createStore } from "redux";

import libraryReducer from "./libraryReducer";

const loadLibrary = () => {
  try {
    const savedLibrary =
      localStorage.getItem(
        "ipod-library"
      );

    if (!savedLibrary) {
      return undefined;
    }

    return JSON.parse(
      savedLibrary
    );
  } catch (error) {
    console.error(
      "No se pudo cargar la biblioteca:",
      error
    );

    return undefined;
  }
};

const saveLibrary = (library) => {
  try {
    localStorage.setItem(
      "ipod-library",
      JSON.stringify(library)
    );
  } catch (error) {
    console.error(
      "No se pudo guardar la biblioteca:",
      error
    );
  }
};

const persistedLibrary =
  loadLibrary();

const store = createStore(
  libraryReducer,
  persistedLibrary
);

store.subscribe(() => {
  saveLibrary(
    store.getState()
  );
});

export default store;