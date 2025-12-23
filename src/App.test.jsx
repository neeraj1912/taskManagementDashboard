import React from "react";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "./store.js";
import App from "./App.jsx";

const renderWithStore = (ui) =>
  render(<Provider store={store}>{ui}</Provider>);

test("renders dashboard title", () => {
  renderWithStore(<App />);
  expect(
    screen.getByText(/Task Management Dashboard/i)
  ).toBeInTheDocument();
});

test("shows add task input", () => {
  renderWithStore(<App />);
  expect(
    screen.getByPlaceholderText(/Add a new task/i)
  ).toBeInTheDocument();
});