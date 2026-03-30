import { r as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime, t as useMutation } from "../_libs/react+tanstack__react-query.mjs";
import { n as ofetch, r as FetchError } from "../_libs/@ag-vibe/auth+[...].mjs";
import { i as setAuthSession, n as getApiBaseUrl, t as Route } from "./login-C5XPzFru.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-Dj-Cd8RQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
async function signIn(body) {
	return ofetch(`${getApiBaseUrl()}/auth/sign-in`, {
		method: "POST",
		body
	});
}
async function signUp(body) {
	return ofetch(`${getApiBaseUrl()}/auth/sign-up`, {
		method: "POST",
		body
	});
}
function getAuthErrorMessage(error, mode) {
	if (error instanceof FetchError && error.response != null) {
		if (mode === "sign-in" && error.response.status === 401) return "Invalid credentials.";
		if (mode === "sign-up" && error.response.status === 409) return "Username already exists.";
	}
	if (error instanceof Error && error.message) return error.message;
	return "Request failed.";
}
function LoginPage() {
	const navigate = Route.useNavigate();
	const [mode, setMode] = (0, import_react.useState)("sign-in");
	const [name, setName] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const authMutation = useMutation({
		mutationFn: async (payload) => {
			if (payload.mode === "sign-in") return signIn({
				name: payload.name,
				password: payload.password
			});
			return signUp({
				name: payload.name,
				password: payload.password
			});
		},
		onSuccess: (session) => {
			setAuthSession({
				accessToken: session.accessToken,
				refreshToken: session.refreshToken,
				tokenType: session.tokenType
			});
			navigate({ to: "/" });
		}
	});
	const errorMessage = authMutation.error ? getAuthErrorMessage(authMutation.error, mode) : null;
	function handleSubmit(event) {
		event.preventDefault();
		const trimmedName = name.trim();
		if (!trimmedName || !password) return;
		authMutation.mutate({
			mode,
			name: trimmedName,
			password
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex min-h-screen items-center justify-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-lg font-semibold",
						children: mode === "sign-in" ? "Sign in" : "Create account"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-[var(--muted)]",
						children: "Minimal auth shell for the starter template."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "rounded-md border border-[var(--border)] px-3 py-2 text-sm",
						onClick: () => setMode("sign-in"),
						children: "Sign in"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "rounded-md border border-[var(--border)] px-3 py-2 text-sm",
						onClick: () => setMode("sign-up"),
						children: "Sign up"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-4",
					onSubmit: handleSubmit,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1 block text-sm",
								children: "Username"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "w-full rounded-md border border-[var(--border)] px-3 py-2",
								type: "text",
								value: name,
								onChange: (event) => setName(event.target.value),
								autoComplete: "username",
								required: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1 block text-sm",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "w-full rounded-md border border-[var(--border)] px-3 py-2",
								type: "password",
								value: password,
								onChange: (event) => setPassword(event.target.value),
								autoComplete: mode === "sign-in" ? "current-password" : "new-password",
								required: true
							})]
						}),
						errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-red-600",
							children: errorMessage
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "w-full rounded-md border border-[var(--border)] px-3 py-2 text-sm",
							type: "submit",
							disabled: authMutation.isPending,
							children: authMutation.isPending ? "Submitting..." : mode === "sign-in" ? "Sign in" : "Create account"
						})
					]
				})
			]
		})
	});
}
//#endregion
export { LoginPage as component };
