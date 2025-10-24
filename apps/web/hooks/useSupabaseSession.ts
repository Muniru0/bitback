"use client";

import { useEffect } from "react";
import { supabase } from "@lib/supabase";
import { useUserStore } from "@store/userStore";

export function useSupabaseSession() {
  const { setUser, setSession, setLoading } = useUserStore();

  useEffect(() => {
    setLoading(true);
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [setSession, setUser, setLoading]);
}
