import { render, screen } from "@testing-library/react";
import App from "../App";

describe("App routing", () => {
  it("renders the home page at the root path", () => {
    window.history.pushState({}, "", "/");

    render(<App />);

    expect(screen.getByRole("heading", { name: /امتياز أكاديمي/i })).toBeInTheDocument();
  });
});
