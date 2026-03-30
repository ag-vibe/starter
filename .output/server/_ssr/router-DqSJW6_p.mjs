import { r as __toESM } from "../_runtime.mjs";
import { i as require_react, n as QueryClientProvider, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as createRouter, c as createRootRouteWithContext, l as useRouter, n as Scripts, o as lazyRouteComponent, r as HeadContent, s as createFileRoute, u as redirect } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as subscribeAuth, o as waitForHydration, r as getToken, t as Route$2 } from "./login-C5XPzFru.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DqSJW6_p.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var context;
function getContext() {
	if (context) return context;
	context = { queryClient: new QueryClient() };
	return context;
}
function TanStackQueryProvider({ children }) {
	const { queryClient } = getContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children
	});
}
var styles_default = "/assets/styles-Dvj6wmby.css";
var Route$1 = createRootRouteWithContext()({
	beforeLoad: async ({ location }) => {
		if (typeof window === "undefined") return;
		await waitForHydration();
		if (location.pathname !== "/login" && !getToken()) throw redirect({ to: "/login" });
	},
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "ag-vibe starter" }
		],
		links: [{
			rel: "stylesheet",
			href: styles_default
		}]
	}),
	shellComponent: RootDocument
});
function RootDocument({ children }) {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const unsubscribe = subscribeAuth(() => {
			if (!getToken()) router.navigate({ to: "/login" });
		});
		waitForHydration().then(() => {
			if (cancelled) return;
			if (router.state.location.pathname !== "/login" && !getToken()) router.navigate({ to: "/login" });
		});
		return () => {
			cancelled = true;
			unsubscribe();
		};
	}, [router]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TanStackQueryProvider, { children }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
var $$splitComponentImporter = () => import("./routes-xRpOSoLj.mjs");
var Route = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var LoginRoute = Route$2.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$1
});
var rootRouteChildren = {
	IndexRoute: Route.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$1
	}),
	LoginRoute
};
var routeTree = Route$1._addFileChildren(rootRouteChildren)._addFileTypes();
function getRouter() {
	return createRouter({
		routeTree,
		context: getContext(),
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultPreloadStaleTime: 0
	});
}
//#endregion
export { getRouter };
