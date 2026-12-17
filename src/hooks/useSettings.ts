"use client";

import { useCallback, useState } from "react";
import { useHydrated } from "./useHydrated";

import {
  loadSettings,
  setGender as persistGender,
  setName as persistName,
  setPersonalize as persistPersonalize,
  type Gender,
} from "@/storage/settings";

export function useSettings() {
  const ready = useHydrated();
  const [storedSettings, setSettings] = useState(loadSettings);
  const settings = ready ? storedSettings : null;

  const setPersonalize = useCallback((value: boolean) => {
    persistPersonalize(value);
    setSettings((current) =>
      current ? { ...current, personalize: value } : current,
    );
  }, []);

  const setName = useCallback((value: string) => {
    persistName(value);
    setSettings((current) => (current ? { ...current, name: value } : current));
  }, []);

  const setGender = useCallback((value: Gender) => {
    persistGender(value);
    setSettings((current) =>
      current ? { ...current, gender: value } : current,
    );
  }, []);

  const reload = useCallback(() => {
    setSettings(loadSettings());
  }, []);

  return {
    ready,
    settings,
    setPersonalize,
    setName,
    setGender,
    reload,
  };
}
