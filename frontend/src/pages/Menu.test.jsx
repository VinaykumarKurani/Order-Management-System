import { render, screen } from "@testing-library/react";
import Menu from "./Menu";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "../context/CartContext";

vi.mock("../api/axios", () => ({
  default: {
    get: vi.fn(() =>
      Promise.resolve({
        data: [
          { _id: "1", name: "Pizza", price: 200, description: "Test pizza" },
        ],
      }),
    ),
  },
}));

test("renders menu items", async () => {
  render(
    <CartProvider>
      <BrowserRouter>
        <Menu />
      </BrowserRouter>
    </CartProvider>,
  );

  expect(await screen.findByText("Pizza")).toBeInTheDocument();
});
