import { render, screen } from "@testing-library/react";
import Checkout from "./Checkout";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "../context/CartContext";

test("place order button disabled when cart is empty", () => {
  render(
    <CartProvider>
      <BrowserRouter>
        <Checkout />
      </BrowserRouter>
    </CartProvider>,
  );

  const button = screen.getByRole("button", { name: /place order/i });
  expect(button).toBeDisabled();
});
