import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProductForm from "./ProductForm";

const push = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
afterEach(() => { vi.unstubAllGlobals(); push.mockReset(); });

describe("Product form", () => {
  it("creates a product with supported fields and navigates to its detail", async () => {
    const request = vi.fn().mockResolvedValue({ ok: true, status: 201, json: async () => ({ id: "product-1" }) });
    vi.stubGlobal("fetch", request);
    render(<ProductForm />);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Camera" } });
    fireEvent.change(screen.getByLabelText("Description"), { target: { value: "Used camera" } });
    fireEvent.change(screen.getByLabelText("Price (EUR)"), { target: { value: "25.00" } });
    fireEvent.click(screen.getByRole("button", { name: "Create product" }));
    await waitFor(() => expect(push).toHaveBeenCalledWith("/products/product-1"));
    expect(request).toHaveBeenCalledWith("/api/products", expect.objectContaining({ method: "POST", body: JSON.stringify({ name: "Camera", description: "Used camera", price: 2500, category: "other", condition: "good", status: "draft", imageKeys: [] }) }));
  });
});

/**
 * ProductForm test - Checks creation payload and navigation after saving.
 *
 * Vitest -> ProductForm -> mocked POST /api/products
 *   `-- mocked router -> /products/[id]
 */
