import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--background)]" aria-label="Starter home">
      <span className="sr-only">Starter home</span>
    </main>
  );
}
