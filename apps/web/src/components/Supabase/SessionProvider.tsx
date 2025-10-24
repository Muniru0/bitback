"use client";

import { useSupabaseSession } from "@hooks/useSupabaseSession";

export default function SupabaseSessionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useSupabaseSession();
  return <>{children}</>;
}
