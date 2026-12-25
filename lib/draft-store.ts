"use client";

import { useSyncExternalStore } from "react";
import type { PreviewResult, ProductId, SceneId, Upload } from "@/types";

/**
 * Rascunho da compra: foto, prévia, cena e pacote escolhidos. Fica em memória e
 * em sessionStorage, para sobreviver a um recarregamento da página.
 */
export interface Draft {
  photo: Upload | null;
  preview: PreviewResult | null;
  sceneId: SceneId;
  productId: ProductId;
  /** false durante a renderização no servidor. */
  hydrated: boolean;
}

const KEY = "passou-aqui:rascunho";
const EMPTY: Draft = {
  photo: null,
  preview: null,
  sceneId: "entrega",
  productId: "bundle",
  hydrated: false,
};

let state: Draft | null = null;
const listeners = new Set<() => void>();

function read(): Draft {
  if (state) return state;
  state = { ...EMPTY, hydrated: true };
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) state = { ...state, ...JSON.parse(saved), hydrated: true };
  } catch {
    // Sem armazenamento (navegação privada): segue só em memória.
  }
  return state as Draft;
}

export function updateDraft(patch: Partial<Omit<Draft, "hydrated">>): void {
  state = { ...read(), ...patch };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Cota cheia ou bloqueada: o rascunho continua em memória.
  }
  listeners.forEach((listener) => listener());
}

/** Trocar a foto invalida a prévia anterior. */
export function setDraftPhoto(photo: Upload | null): void {
  updateDraft({ photo, preview: null });
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useDraft(): Draft {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
