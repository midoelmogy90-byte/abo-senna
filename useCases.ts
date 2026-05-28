"use client";

import { useEffect, useState, useCallback } from "react";
import { subscribeToCases, CaseFilters } from "@/lib/cases";
import { Case, Department } from "@/types";
import { useAuth } from "./useAuth";

export function useCases(initialFilters: CaseFilters = {}) {
  const { user, getToken } = useAuth();
  const [cases,   setCases  ] = useState<Case[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<CaseFilters>(initialFilters);

  useEffect(() => {
    if (!user || user.status !== "approved") {
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsub = subscribeToCases(filters, (data) => {
      setCases(data);
      setLoading(false);
    });

    return unsub;
  }, [filters, user]);

  const setGovernorate = useCallback((gov: string) => {
    setFilters((prev) => ({
      ...prev,
      governorate: gov === "الكل" ? undefined : gov,
    }));
  }, []);

  const setDepartment = useCallback((dept: string) => {
    setFilters((prev) => ({
      ...prev,
      department: dept === "الكل" ? undefined : (dept as Department),
    }));
  }, []);

  // Unlock case via API route
  const unlockCase = useCallback(
    async (caseId: string): Promise<{ patient_name: string; patient_phone: string }> => {
      const token = await getToken();
      const res   = await fetch("/api/unlock-case", {
        method:  "POST",
        headers: {
          "Content-Type":  "application/json",
          Authorization:   `Bearer ${token}`,
        },
        body: JSON.stringify({ caseId }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to unlock case");
      }

      return res.json();
    },
    [getToken]
  );

  // Complete case via API route
  const completeCase = useCallback(
    async (caseId: string): Promise<void> => {
      const token = await getToken();
      const res   = await fetch("/api/complete-case", {
        method:  "POST",
        headers: {
          "Content-Type":  "application/json",
          Authorization:   `Bearer ${token}`,
        },
        body: JSON.stringify({ caseId }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to complete case");
      }
    },
    [getToken]
  );

  return {
    cases,
    loading,
    filters,
    setGovernorate,
    setDepartment,
    unlockCase,
    completeCase,
  };
}
