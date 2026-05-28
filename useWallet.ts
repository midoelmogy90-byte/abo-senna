"use client";

import { useEffect, useState, useCallback } from "react";
import { subscribeToUser } from "@/lib/users";
import {
  submitRechargeRequest,
  subscribeToDoctorRechargeHistory,
} from "@/lib/wallet";
import { getSettings } from "@/lib/settings";
import { RechargeRequest, AppSettings } from "@/types";
import { useAuth } from "./useAuth";

export function useWallet() {
  const { user, firebaseUser, getToken } = useAuth();

  const [balance,  setBalance ] = useState<number>(user?.wallet_balance ?? 0);
  const [history,  setHistory ] = useState<RechargeRequest[]>([]);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [loading,  setLoading ] = useState(true);

  // Load settings once
  useEffect(() => {
    getSettings().then(setSettings).catch(console.error);
  }, []);

  // Real-time wallet balance
  useEffect(() => {
    if (!firebaseUser) return;
    const unsub = subscribeToUser(firebaseUser.uid, (u) => {
      setBalance(u.wallet_balance);
      setLoading(false);
    });
    return unsub;
  }, [firebaseUser]);

  // Real-time recharge history
  useEffect(() => {
    if (!firebaseUser) return;
    const unsub = subscribeToDoctorRechargeHistory(
      firebaseUser.uid,
      setHistory
    );
    return unsub;
  }, [firebaseUser]);

  // Submit recharge request
  const recharge = useCallback(
    async (payload: {
      senderPhone:      string;
      receiptImage:     File;
      requestedCredits: number;
    }): Promise<void> => {
      if (!user || !settings) throw new Error("Not ready");

      await submitRechargeRequest({
        doctorId:         user.uid,
        doctorName:       user.name,
        senderPhone:      payload.senderPhone,
        receiptImage:     payload.receiptImage,
        requestedCredits: payload.requestedCredits,
        creditPriceEgp:   settings.credit_price_egp,
      });
    },
    [user, settings]
  );

  // Admin approve recharge
  const approveRecharge = useCallback(
    async (requestId: string): Promise<void> => {
      const token = await getToken();
      const res   = await fetch("/api/approve-recharge", {
        method:  "POST",
        headers: {
          "Content-Type":  "application/json",
          Authorization:   `Bearer ${token}`,
        },
        body: JSON.stringify({ requestId, action: "approve" }),
      });
      if (!res.ok) throw new Error(await res.text());
    },
    [getToken]
  );

  const rejectRecharge = useCallback(
    async (requestId: string, adminNote: string): Promise<void> => {
      const token = await getToken();
      const res   = await fetch("/api/approve-recharge", {
        method:  "POST",
        headers: {
          "Content-Type":  "application/json",
          Authorization:   `Bearer ${token}`,
        },
        body: JSON.stringify({ requestId, action: "reject", adminNote }),
      });
      if (!res.ok) throw new Error(await res.text());
    },
    [getToken]
  );

  return {
    balance,
    history,
    settings,
    loading,
    recharge,
    approveRecharge,
    rejectRecharge,
    creditPriceEgp: settings?.credit_price_egp ?? 5,
  };
}
