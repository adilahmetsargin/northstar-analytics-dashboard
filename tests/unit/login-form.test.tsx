import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { LoginForm } from "@/components/auth/login-form";

describe("LoginForm", () => {
  beforeEach(() => {
    document.cookie = "session=; Max-Age=0; path=/";
    jest.clearAllMocks();
  });

  it("creates a demo session with default credentials", async () => {
    render(<LoginForm />);

    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(document.cookie).toContain("session=founder@northstar.dev");
      expect(toast.success).toHaveBeenCalledWith("Signed in to demo workspace");
    });
  });

  it("shows validation errors", async () => {
    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "bad" } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "short" } });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    expect(await screen.findByText("Enter a valid email")).toBeInTheDocument();
    expect(screen.getByText("Password must be at least 8 characters")).toBeInTheDocument();
  });
});
