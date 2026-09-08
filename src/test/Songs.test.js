import { render } from "@testing-library/react";
import Songs from "../components/Songs";

describe("Songs", () => {
  test("no renderiza contenido cuando songs no es un arreglo", () => {
    const { container } = render(<Songs songs={null} />);
    expect(container.firstChild).toBeNull();
  });
});
