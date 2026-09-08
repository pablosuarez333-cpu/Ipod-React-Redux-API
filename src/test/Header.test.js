import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import Header from "../components/Header";

describe("Header", () => {
  test("renderiza correctamente el título de la aplicación", () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    expect(
      screen.getByText("iPod Playlist")
    ).toBeInTheDocument();
  });

  test("renderiza el enlace de Biblioteca", () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    const libraryLink =
      screen.getByRole("link", {
        name: "Biblioteca",
      });

    expect(libraryLink).toBeInTheDocument();
    expect(libraryLink).toHaveAttribute(
      "href",
      "/"
    );
  });
});