import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("adds, edits, and deletes notes", () => {
  render(<App />);
  // Add note
  fireEvent.change(screen.getByPlaceholderText(/title/i), {
    target: { value: "Test Note" },
  });
  fireEvent.change(screen.getByPlaceholderText(/content/i), {
    target: { value: "Test Content" },
  });
  fireEvent.click(screen.getByText(/add note/i));
  expect(screen.getByText(/test note/i)).toBeInTheDocument();

  // Edit note
  fireEvent.click(screen.getByText(/edit/i));
  fireEvent.change(screen.getByDisplayValue(/test note/i), {
    target: { value: "Edited Note" },
  });
  fireEvent.click(screen.getByText(/save/i));
  expect(screen.getByText(/edited note/i)).toBeInTheDocument();

  // Delete note
  fireEvent.click(screen.getByText(/delete/i));
  expect(screen.queryByText(/edited note/i)).not.toBeInTheDocument();
});

test("shows error when adding empty note", () => {
  render(<App />);
  fireEvent.click(screen.getByText(/add note/i));
  expect(screen.getByText(/required/i)).toBeInTheDocument();
});