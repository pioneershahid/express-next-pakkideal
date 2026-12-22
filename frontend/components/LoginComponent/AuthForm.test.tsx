import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AuthForm from "./AuthForm";

afterEach(() => vi.unstubAllGlobals());

describe("AuthForm sign in", () => {
  it("posts credentials to the Next.js sign-in route and calls onSuccess", async () => {
    const onSuccess = vi.fn();
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ authenticated: true }) });
    vi.stubGlobal("fetch", fetchMock);
    render(<AuthForm onSuccess={onSuccess} />);

    fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "dev@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Password (min 8 chars)"), { target: { value: "Passw0rd!" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign In" }));

    await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
    expect(fetchMock).toHaveBeenCalledWith("/api/auth/signin", expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ email: "dev@example.com", password: "Passw0rd!" }),
    }));
  });
});

/**
 * AuthForm test - Checks sign-in with mocked fetch and success callback.
 *
 * Inputs: test credentials and mock response; verifies request and onSuccess.
 * Vitest -> AuthForm (onSuccess) -> mocked POST /api/auth/signin
 */
