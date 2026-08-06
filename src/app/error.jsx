"use client";

import { useEffect } from "react";

import ErrorPage from "@/components/shared/ErrorPage";

export default function Error({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 flex-col">
      <ErrorPage onRetry={retry} />
    </main>
  );
}
