"use client";

import { useCallback, useEffect, useState } from "react";
import { refreshOrder } from "@/services/order-flow";
import type { Order } from "@/types";

type State =
  | { phase: "loading"; order: null }
  | { phase: "missing"; order: null }
  | { phase: "found"; order: Order };

/** Consulta o pedido a cada segundo enquanto houver vídeo em andamento. */
export function useOrder(id: string) {
  const [state, setState] = useState<State>({ phase: "loading", order: null });

  const apply = useCallback((order: Order | null) => {
    setState(
      order ? { phase: "found", order } : { phase: "missing", order: null },
    );
  }, []);

  useEffect(() => {
    let active = true;
    const load = () =>
      refreshOrder(id)
        .then((order) => active && apply(order))
        .catch(() => active && apply(null));
    load();
    const timer = setInterval(load, 1000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [id, apply]);

  return { ...state, setOrder: apply };
}
