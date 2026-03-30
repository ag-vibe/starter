import { o as lazyRouteComponent, s as createFileRoute, u as redirect } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as createAuthClient } from "../_libs/@ag-vibe/auth+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-C5XPzFru.js
var DEFAULT_API_BASE_URL = "https://allinone.wibus.ren/api/v1";
var STORAGE_KEY = "ag-vibe-starter.api-base-url";
function getApiBaseUrl() {
	if (typeof window !== "undefined") {
		const stored = window.localStorage.getItem(STORAGE_KEY)?.trim();
		if (stored) return stored;
	}
	const configured = (void 0)?.trim();
	if (configured) return configured;
	return DEFAULT_API_BASE_URL;
}
var auth = createAuthClient({
	baseUrl: getApiBaseUrl,
	appId: "ag-vibe-starter"
});
function getToken() {
	const { session } = auth.store.getState();
	return session?.accessToken ?? null;
}
function setAuthSession(session) {
	auth.store.getState().setSession(session);
}
function subscribeAuth(fn) {
	return auth.store.subscribe((_state, prev) => {
		const cur = auth.store.getState();
		if (prev.isAuthenticated !== cur.isAuthenticated) fn();
	});
}
function waitForHydration() {
	return auth.waitForHydration();
}
var $$splitComponentImporter = () => import("./login-Dj-Cd8RQ.mjs");
var Route = createFileRoute("/login")({
	beforeLoad: async () => {
		if (typeof window === "undefined") return;
		await waitForHydration();
		if (getToken()) throw redirect({ to: "/" });
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { subscribeAuth as a, setAuthSession as i, getApiBaseUrl as n, waitForHydration as o, getToken as r, Route as t };
