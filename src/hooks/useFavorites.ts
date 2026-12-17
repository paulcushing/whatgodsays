"use client";

import { useCallback, useMemo, useState } from "react";
import { useHydrated } from "./useHydrated";

import { loadFavoriteIds, saveFavoriteIds } from "@/storage/favorites";

const emptyIds: string[] = [];

export function useFavorites() {
  const ready = useHydrated();
  const [storedSavedIds, setSavedIds] = useState(loadFavoriteIds);
  const savedIds = ready ? storedSavedIds : emptyIds;

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);
  const isSaved = useCallback((id: string) => savedSet.has(id), [savedSet]);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((current) => {
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [id, ...current];
      saveFavoriteIds(next);
      return next;
    });
  }, []);

  return { ready, savedIds, isSaved, toggleSaved };
}
