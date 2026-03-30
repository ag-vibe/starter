import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { getToken, setAuthSession, waitForHydration } from "@/lib/auth";
import { getAuthErrorMessage, signIn, signUp } from "@/lib/auth-actions";

type AuthMode = "sign-in" | "sign-up";

export const Route = createFileRoute("/login")({
  beforeLoad: async () => {
    if (typeof window === "undefined") return;

    await waitForHydration();

    if (getToken()) {
      throw redirect({ to: "/" });
    }
  },
  component: LoginPage,
});

function LoginPage() {
  const navigate = Route.useNavigate();
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const authMutation = useMutation({
    mutationFn: async (payload: { mode: AuthMode; name: string; password: string }) => {
      if (payload.mode === "sign-in") {
        return signIn({ name: payload.name, password: payload.password });
      }

      return signUp({ name: payload.name, password: payload.password });
    },
    onSuccess: (session) => {
      setAuthSession({
        accessToken: session.accessToken,
        refreshToken: session.refreshToken,
        tokenType: session.tokenType,
      });
      void navigate({ to: "/" });
    },
  });

  const errorMessage = authMutation.error ? getAuthErrorMessage(authMutation.error, mode) : null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName || !password) return;

    authMutation.mutate({
      mode,
      name: trimmedName,
      password,
    });
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <section className="w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="mb-6">
          <h1 className="text-lg font-semibold">
            {mode === "sign-in" ? "Sign in" : "Create account"}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Minimal auth shell for the starter template.
          </p>
        </div>

        <div className="mb-4 flex gap-2">
          <button
            type="button"
            className="rounded-md border border-[var(--border)] px-3 py-2 text-sm"
            onClick={() => setMode("sign-in")}
          >
            Sign in
          </button>
          <button
            type="button"
            className="rounded-md border border-[var(--border)] px-3 py-2 text-sm"
            onClick={() => setMode("sign-up")}
          >
            Sign up
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-1 block text-sm">Username</span>
            <input
              className="w-full rounded-md border border-[var(--border)] px-3 py-2"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="username"
              required
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm">Password</span>
            <input
              className="w-full rounded-md border border-[var(--border)] px-3 py-2"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
              required
            />
          </label>

          {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}

          <button
            className="w-full rounded-md border border-[var(--border)] px-3 py-2 text-sm"
            type="submit"
            disabled={authMutation.isPending}
          >
            {authMutation.isPending
              ? "Submitting..."
              : mode === "sign-in"
                ? "Sign in"
                : "Create account"}
          </button>
        </form>
      </section>
    </main>
  );
}
