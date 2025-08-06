"use client";
import { StorageEnum } from "./enums";

const isBrowser = typeof window !== "undefined";

export const getItem = <T>(key: StorageEnum): T | null => {
  if (!isBrowser) return null;

  try {
    const result = window.localStorage.getItem(key);
    if (result) {
      return JSON.parse(result);
    }
  } catch (error) {
    console.error("Error parsing item from localStorage:", error);
  }

  return null;
};

export const getStringItem = (key: StorageEnum): string | null => {
  if (!isBrowser) return null;
  return localStorage.getItem(key);
};

export const setItem = <T>(key: StorageEnum, value: T): void => {
  if (!isBrowser) return;
  localStorage.setItem(key, JSON.stringify(value));
};

export const removeItem = (key: StorageEnum): void => {
  if (!isBrowser) return;
  localStorage.removeItem(key);
};

export const clearItems = (): void => {
  if (!isBrowser) return;
  localStorage.clear();
};

export const getAllItems = (): Record<string, any> => {
  const items: Record<string, any> = {};
  if (!isBrowser) return items;

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i) as string;
    items[key] = getItem(key as StorageEnum);
  }

  return items;
};
