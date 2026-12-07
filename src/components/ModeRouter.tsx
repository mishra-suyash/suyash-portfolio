"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { resolveMode } from "@/lib/prefs";

/** Redirects "/" to the best mode. Renders nothing. Runs only on the client, so SSR HTML is never mismatched. */
export default function ModeRouter() {
  const router = useRouter();
  useEffect(() => {
    router.replace(resolveMode() === "gui" ? "/gui" : "/terminal");
  }, [router]);
  return null;
}
