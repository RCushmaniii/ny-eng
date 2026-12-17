import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type Announce = (message: string) => void;

const AnnounceContext = createContext<Announce>(() => undefined);

/**
 * One polite live region for the whole app. Screens call `useAnnounce()` for
 * state changes ("Recording started", "Sample complete"). Timers never
 * announce each second.
 */
export function LiveRegionProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const timer = useRef<number | null>(null);

  const announce = useCallback<Announce>((text) => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    // Clear first so that repeating the same sentence is announced again.
    setMessage("");
    timer.current = window.setTimeout(() => {
      setMessage(text);
      timer.current = null;
    }, 60);
  }, []);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  return (
    <AnnounceContext.Provider value={announce}>
      {children}
      <div className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
        {message}
      </div>
    </AnnounceContext.Provider>
  );
}

export function useAnnounce(): Announce {
  return useContext(AnnounceContext);
}
