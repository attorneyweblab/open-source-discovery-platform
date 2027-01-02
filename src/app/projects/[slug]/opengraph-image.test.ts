import { notFound } from "next/navigation";
import { describe, expect, it, vi } from "vitest";
import OpenGraphImage from "./opengraph-image";

vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

vi.mock("next/og", () => ({
  ImageResponse: class ImageResponse {},
}));

describe("OpenGraphImage", () => {
  it("calls notFound for a made-up project", async () => {
    await expect(
      OpenGraphImage({
        params: Promise.resolve({
          slug: "made-up-project-that-does-not-exist",
        }),
      }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFound).toHaveBeenCalledTimes(1);
  });
});
