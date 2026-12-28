"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export const APPLICATION_SECTION_ID = "application";
export const applicationFieldId = (field: string) => `application-${field}`;

interface RoleSelection {
  role: string;
  setRole: (role: string) => void;
  /** Picks the role, then brings the form into view and puts the cursor in its first field. */
  applyFor: (role: string) => void;
}

const RoleSelectionContext = createContext<RoleSelection | null>(null);

/** Shares the chosen role between the open-roles list and the application form further down. */
export function RoleSelectionProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState("");

  const applyFor = useCallback((next: string) => {
    setRole(next);
    const section = document.getElementById(APPLICATION_SECTION_ID);
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    // Focus without a second jump; screen readers and keyboards land in the form.
    document.getElementById(applicationFieldId("fullName"))?.focus({ preventScroll: true });
    history.replaceState(null, "", `#${APPLICATION_SECTION_ID}`);
  }, []);

  const value = useMemo(() => ({ role, setRole, applyFor }), [role, applyFor]);
  return <RoleSelectionContext.Provider value={value}>{children}</RoleSelectionContext.Provider>;
}

export function useRoleSelection() {
  const context = useContext(RoleSelectionContext);
  if (!context) throw new Error("useRoleSelection must be used inside RoleSelectionProvider.");
  return context;
}
