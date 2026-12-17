import { act, createElement } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";

import { saveFavoriteIds } from "@/storage/favorites";
import { useFavorites } from "./useFavorites";

function FavoriteStatus() {
  const { ready, isSaved } = useFavorites();
  return ready && isSaved("identity-1") ? "Saved" : "Save";
}

it("hydrates server markup before showing favorites already on the device", async () => {
  const container = document.createElement("div");
  const view = createElement(FavoriteStatus);
  container.innerHTML = renderToString(view);
  expect(container.textContent).toBe("Save");

  saveFavoriteIds(["identity-1"]);
  const onRecoverableError = vi.fn();
  let root: Root | undefined;
  try {
    await act(async () => {
      root = hydrateRoot(container, view, { onRecoverableError });
    });
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(container.textContent).toBe("Saved");
  } finally {
    act(() => root?.unmount());
  }
});
