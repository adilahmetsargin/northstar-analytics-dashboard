"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="container flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <p className="text-sm text-muted-foreground">Something went wrong.</p>
      <h1 className="text-3xl font-semibold">The dashboard could not be loaded.</h1>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
