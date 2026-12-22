import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Catalogue from "./Catalogue";

const push = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
afterEach(() => { vi.unstubAllGlobals(); push.mockReset(); });

describe("Catalogue search", () => {
  it("converts displayed euro prices to cents and preserves user filters in a shareable URL", async () => {
    const request = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ data: [], nextCursor: null }) });
    vi.stubGlobal("fetch", request);
    render(<Catalogue initialFilters={{ q: "bike", min: "25.50", sort: "price-low" }} />);
    await waitFor(() => expect(request).toHaveBeenCalled());
    const initialRequest = new URL(String(request.mock.calls[0][0]), "http://localhost:4306");
    expect(initialRequest.searchParams.get("q")).toBe("bike");
    expect(initialRequest.searchParams.get("min")).toBe("2550");
    expect(initialRequest.searchParams.get("sort")).toBe("price-low");
    fireEvent.change(screen.getByLabelText("Location"), { target: { value: "Galway" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply filters" }));
    const query = new URL(String(push.mock.calls[0][0]), "http://localhost:4306");
    expect(query.pathname).toBe("/search");
    expect(query.searchParams.get("min")).toBe("25.50");
    expect(query.searchParams.get("location")).toBe("Galway");
  });
});

/**
 * Catalogue test - Checks euro-to-cents conversion and shareable search filters.
 *
 * Vitest -> Catalogue (initialFilters) -> mocked /api/catalogue
 *   `-- mocked router -> /search
 */
