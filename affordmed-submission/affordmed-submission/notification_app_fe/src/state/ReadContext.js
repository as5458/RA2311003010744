import React, { createContext, useContext, useState, useCallback } from "react";
import { Log } from "logging-middleware";

const ReadContext = createContext(null);

export function ReadProvider({ children }) {
  // Set of notification IDs the user has viewed in this session.
  const [readIds, setReadIds] = useState(() => new Set());

  const markRead = useCallback((id) => {
    setReadIds(prev => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      Log("frontend", "info", "state", `marked notification ${id} as read`);
      return next;
    });
  }, []);

  const isRead = useCallback((id) => readIds.has(id), [readIds]);

  return (
    <ReadContext.Provider value={{ readIds, markRead, isRead }}>
      {children}
    </ReadContext.Provider>
  );
}

export function useRead() {
  const ctx = useContext(ReadContext);
  if (!ctx) throw new Error("useRead must be used within ReadProvider");
  return ctx;
}
