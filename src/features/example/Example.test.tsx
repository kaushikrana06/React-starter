import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import ExamplePage from "./ExamplePage";

it("renders and clicks", async () => {
  const user = userEvent.setup();
  render(<ExamplePage />);
  expect(screen.getByText(/example feature/i)).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /click me/i }));
});
