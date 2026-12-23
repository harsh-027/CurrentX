import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, _ as createFileRoute, b as useNavigate, d as HeadContent, f as useRouterState, g as lazyRouteComponent, h as Outlet, m as createRouter, u as Scripts, v as createRootRoute, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Moon, i as Search, n as TriangleAlert, o as Menu, r as Sun, t as X } from "../_libs/lucide-react.mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, o as __exportAll, r as createServerFn } from "./ssr.mjs";
import { n as authMiddleware, r as getBaseURL, t as auth } from "./middleware-DVDx28YY.mjs";
import { At as isSafeUrlScheme, Mt as capitalizeFirstLetter, Nt as toKebabCase, cr as string, ir as object, lr as union, o as createFetch, rr as number, s as isPayloadMethod, tr as literal } from "../_libs/@better-auth/core+[...].mjs";
import { a as atom, i as onSet, n as STORE_UNMOUNT_DELAY, r as onMount, t as listenKeys } from "../_libs/nanostores.mjs";
import { n as defu } from "../_libs/defu.mjs";
import { t as motion } from "../_libs/framer-motion+[...].mjs";
import { n as THEME_BOOT, o as isCountryCode, s as publishersFromArticles, t as CATEGORIES } from "./types-C2TSLKq9.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-lpJn7fru.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var JSON_SIGNATURE = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
var SPECIAL_VALUES = {
	true: true,
	false: false,
	null: null,
	undefined: void 0,
	nan: NaN,
	infinity: Number.POSITIVE_INFINITY,
	"-infinity": Number.NEGATIVE_INFINITY
};
var ISO_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,7}))?(?:Z|([+-])(\d{2}):(\d{2}))$/;
function isValidDate(date) {
	return date instanceof Date && !isNaN(date.getTime());
}
function parseISODate(value) {
	const match = ISO_DATE_REGEX.exec(value);
	if (!match) return null;
	const [, year, month, day, hour, minute, second, ms, offsetSign, offsetHour, offsetMinute] = match;
	const date = new Date(Date.UTC(parseInt(year, 10), parseInt(month, 10) - 1, parseInt(day, 10), parseInt(hour, 10), parseInt(minute, 10), parseInt(second, 10), ms ? parseInt(ms.padEnd(3, "0"), 10) : 0));
	if (offsetSign) {
		const offset = (parseInt(offsetHour, 10) * 60 + parseInt(offsetMinute, 10)) * (offsetSign === "+" ? -1 : 1);
		date.setUTCMinutes(date.getUTCMinutes() + offset);
	}
	return isValidDate(date) ? date : null;
}
function betterJSONParse(value, options = {}) {
	const { strict = false, warnings = false, reviver, parseDates = true } = options;
	if (typeof value !== "string") return value;
	const trimmed = value.trim();
	const lowerValue = trimmed.toLowerCase();
	if (lowerValue.length <= 9 && lowerValue in SPECIAL_VALUES) return SPECIAL_VALUES[lowerValue];
	if (!JSON_SIGNATURE.test(trimmed)) {
		if (strict) throw new SyntaxError("[better-json] Invalid JSON");
		return value;
	}
	try {
		const secureReviver = (key, value) => {
			if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
				if (strict) throw new Error("[better-json] Potential prototype pollution attempt detected");
				if (warnings) console.warn(`[better-json] Dropping "${key}" key to prevent prototype pollution`);
				return;
			}
			if (parseDates && typeof value === "string") {
				const date = parseISODate(value);
				if (date) return date;
			}
			return reviver ? reviver(key, value) : value;
		};
		return JSON.parse(trimmed, secureReviver);
	} catch (error) {
		if (strict) throw error;
		return value;
	}
}
function parseJSON(value, options = { strict: true }) {
	return betterJSONParse(value, options);
}
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-bg px-6 text-center text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-accent",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-muted",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var listBookmarkIds = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("fc678425d1bd40a13a61f4846c3c35de9be292491cae01b4e852711155d1cd42"));
var listBookmarks = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("59a3aa9faa366410d96cd60996179059715ea499f9628a44fca247401cfa91a1"));
var listHistory = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("2026adfbf5d8bd27d9410ce759fc3aae4a6665f73962e1d67eabe6251f06d3cc"));
var toggleBookmark = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((article) => article).handler(createSsrRpc("5ac81cef4024ecac9b40885064c475632bf3465989a54894b2de5d199db90e15"));
var recordRead = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((article) => article).handler(createSsrRpc("773a61068e01f08a40841b580300d00ccb5e567bdcf75a023d6c7bad326e11b3"));
var clearHistory = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("19180294fde9cbb4186d816f26e49f645cec98e61e82a728f31cea17825b7f5c"));
var redirectPlugin = {
	id: "redirect",
	name: "Redirect",
	hooks: { onSuccess(context) {
		if (context.data?.url && context.data?.redirect && isSafeUrlScheme(context.data.url)) {
			if (typeof window !== "undefined" && window.location) {
				if (window.location) try {
					window.location.href = context.data.url;
				} catch {}
			}
		}
	} }
};
function isPlainObject(value) {
	if (typeof value !== "object" || value === null) return false;
	const prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || prototype === null;
}
/**
* Deep structural equality for JSON-serializable values.
* Handles: primitives, null, arrays, and plain objects.
* Short-circuits on referential equality at every recursion level.
*/
function isJsonEqual(a, b) {
	if (a === b) return true;
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length !== b.length) return false;
		for (let i = 0; i < a.length; i++) if (!isJsonEqual(a[i], b[i])) return false;
		return true;
	}
	if (isPlainObject(a) && isPlainObject(b)) {
		const keysA = Object.keys(a);
		const keysB = Object.keys(b);
		if (keysA.length !== keysB.length) return false;
		for (const key of keysA) if (!(key in b) || !isJsonEqual(a[key], b[key])) return false;
		return true;
	}
	return false;
}
/**
* Attach an equality gate to a nanostores atom via `onSet`.
* When `isEqual(currentValue, newValue)` returns true, the `set()` call
* is aborted: no listeners fire, no framework re-renders occur.
*
* Returns the unsubscribe function from `onSet`.
*/
function withEquality(store, isEqual) {
	return onSet(store, ({ newValue, abort }) => {
		if (isEqual(store.value, newValue)) abort();
	});
}
var kAuthQuery = Symbol.for("better-auth:auth-query");
function isAuthQueryStore(store) {
	return kAuthQuery in store && store[kAuthQuery] === true;
}
function createAuthQueryAtom(initialValue) {
	const queryAtom = /* @__PURE__ */ atom(initialValue);
	Object.defineProperty(queryAtom, kAuthQuery, { value: true });
	return queryAtom;
}
var kBroadcastChannel = Symbol.for("better-auth:broadcast-channel");
var now$1 = () => Math.floor(Date.now() / 1e3);
var WindowBroadcastChannel = class {
	listeners = /* @__PURE__ */ new Set();
	name;
	constructor(name = "better-auth.message") {
		this.name = name;
	}
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	post(message) {
		if (typeof window === "undefined") return;
		try {
			localStorage.setItem(this.name, JSON.stringify({
				...message,
				timestamp: now$1()
			}));
		} catch {}
	}
	setup() {
		if (typeof window === "undefined" || typeof window.addEventListener === "undefined") return () => {};
		const target = window;
		const handler = (event) => {
			if (event.key !== this.name) return;
			const message = JSON.parse(event.newValue ?? "{}");
			if (message?.event !== "session" || !message?.data) return;
			this.listeners.forEach((listener) => listener(message));
		};
		target.addEventListener("storage", handler);
		return () => {
			target.removeEventListener("storage", handler);
		};
	}
};
function getGlobalBroadcastChannel(name = "better-auth.message") {
	if (!globalThis[kBroadcastChannel]) globalThis[kBroadcastChannel] = new WindowBroadcastChannel(name);
	return globalThis[kBroadcastChannel];
}
var kFocusManager = Symbol.for("better-auth:focus-manager");
var WindowFocusManager = class {
	listeners = /* @__PURE__ */ new Set();
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	setFocused(focused) {
		this.listeners.forEach((listener) => listener(focused));
	}
	setup() {
		if (typeof window === "undefined" || typeof document === "undefined" || typeof window.addEventListener === "undefined") return () => {};
		const target = document;
		const visibilityHandler = () => {
			if (document.visibilityState === "visible") this.setFocused(true);
		};
		target.addEventListener("visibilitychange", visibilityHandler, false);
		return () => {
			target.removeEventListener("visibilitychange", visibilityHandler, false);
		};
	}
};
function getGlobalFocusManager() {
	if (!globalThis[kFocusManager]) globalThis[kFocusManager] = new WindowFocusManager();
	return globalThis[kFocusManager];
}
var kOnlineManager = Symbol.for("better-auth:online-manager");
var WindowOnlineManager = class {
	listeners = /* @__PURE__ */ new Set();
	isOnline = globalThis.navigator?.onLine ?? true;
	activeSetups = 0;
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	setOnline(online) {
		this.isOnline = online;
		this.listeners.forEach((listener) => listener(online));
	}
	setup() {
		if (typeof window === "undefined" || typeof window.addEventListener === "undefined") return () => {};
		const online = globalThis.navigator?.onLine;
		if (this.activeSetups === 0 && typeof online === "boolean") this.isOnline = online;
		this.activeSetups++;
		const target = window;
		const onOnline = () => this.setOnline(true);
		const onOffline = () => this.setOnline(false);
		target.addEventListener("online", onOnline, false);
		target.addEventListener("offline", onOffline, false);
		let active = true;
		return () => {
			if (!active) return;
			active = false;
			this.activeSetups--;
			target.removeEventListener("online", onOnline, false);
			target.removeEventListener("offline", onOffline, false);
		};
	}
};
function getGlobalOnlineManager() {
	if (!globalThis[kOnlineManager]) globalThis[kOnlineManager] = new WindowOnlineManager();
	return globalThis[kOnlineManager];
}
var now = () => Math.floor(Date.now() / 1e3);
/**
* Rate limit: don't refetch on focus if a session request was made within this many seconds
*/
var FOCUS_REFETCH_RATE_LIMIT_SECONDS = 5;
function createSessionRefreshManager(opts) {
	const { fetchSession, shouldPollSession = () => true, sessionSignal, options = {} } = opts;
	const refetchInterval = options.sessionOptions?.refetchInterval ?? 0;
	const refetchOnWindowFocus = options.sessionOptions?.refetchOnWindowFocus ?? true;
	const refetchWhenOffline = options.sessionOptions?.refetchWhenOffline ?? false;
	const state = {
		isInitialized: false,
		lastSessionRequest: 0
	};
	const shouldRefetch = () => {
		return refetchWhenOffline || getGlobalOnlineManager().isOnline;
	};
	const triggerRefetch = (event) => {
		if (!shouldRefetch()) return;
		if (event?.event === "storage") {
			fetchSession();
			return;
		}
		if (event?.event === "poll") {
			state.lastSessionRequest = now();
			fetchSession();
			return;
		}
		if (event?.event === "visibilitychange") {
			if (now() - state.lastSessionRequest < FOCUS_REFETCH_RATE_LIMIT_SECONDS) return;
			state.lastSessionRequest = now();
			fetchSession();
			return;
		}
		fetchSession();
	};
	const broadcastSessionUpdate = (trigger) => {
		getGlobalBroadcastChannel().post({
			event: "session",
			data: { trigger },
			clientId: Math.random().toString(36).substring(7)
		});
	};
	const setupPolling = () => {
		if (refetchInterval && refetchInterval > 0) state.pollInterval = setInterval(() => {
			if (shouldPollSession()) triggerRefetch({ event: "poll" });
		}, refetchInterval * 1e3);
	};
	const setupBroadcast = () => {
		state.unsubscribeBroadcast = getGlobalBroadcastChannel().subscribe(() => {
			triggerRefetch({ event: "storage" });
		});
	};
	const setupFocusRefetch = () => {
		if (!refetchOnWindowFocus) return;
		state.unsubscribeFocus = getGlobalFocusManager().subscribe(() => {
			triggerRefetch({ event: "visibilitychange" });
		});
	};
	const setupOnlineRefetch = () => {
		state.unsubscribeOnline = getGlobalOnlineManager().subscribe((online) => {
			if (online) triggerRefetch({ event: "visibilitychange" });
		});
	};
	const setupSignalSubscription = () => {
		state.unsubscribeSignal = sessionSignal.listen(() => {
			fetchSession();
		});
	};
	const init = () => {
		if (state.isInitialized) return;
		state.isInitialized = true;
		setupSignalSubscription();
		if (typeof window === "undefined") return;
		setupPolling();
		setupBroadcast();
		setupFocusRefetch();
		setupOnlineRefetch();
		state.cleanupBroadcastSetup = getGlobalBroadcastChannel().setup();
		state.cleanupFocusSetup = getGlobalFocusManager().setup();
		state.cleanupOnlineSetup = getGlobalOnlineManager().setup();
	};
	const cleanup = () => {
		if (!state.isInitialized) return;
		if (state.pollInterval) {
			clearInterval(state.pollInterval);
			state.pollInterval = void 0;
		}
		if (state.unsubscribeBroadcast) {
			state.unsubscribeBroadcast();
			state.unsubscribeBroadcast = void 0;
		}
		if (state.unsubscribeFocus) {
			state.unsubscribeFocus();
			state.unsubscribeFocus = void 0;
		}
		if (state.unsubscribeOnline) {
			state.unsubscribeOnline();
			state.unsubscribeOnline = void 0;
		}
		if (state.unsubscribeSignal) {
			state.unsubscribeSignal();
			state.unsubscribeSignal = void 0;
		}
		if (state.cleanupBroadcastSetup) {
			state.cleanupBroadcastSetup();
			state.cleanupBroadcastSetup = void 0;
		}
		if (state.cleanupFocusSetup) {
			state.cleanupFocusSetup();
			state.cleanupFocusSetup = void 0;
		}
		if (state.cleanupOnlineSetup) {
			state.cleanupOnlineSetup();
			state.cleanupOnlineSetup = void 0;
		}
		state.isInitialized = false;
		state.lastSessionRequest = 0;
	};
	return {
		init,
		cleanup,
		triggerRefetch,
		broadcastSessionUpdate
	};
}
var isServer = () => typeof window === "undefined";
var SESSION_MOUNT_DEDUPE_INTERVAL = STORE_UNMOUNT_DELAY;
function hydrateSessionAtom(sessionAtom, session) {
	if (typeof window === "undefined") return;
	const currentSession = sessionAtom.get();
	if (currentSession.data !== null || session === null) return;
	sessionAtom.set({
		...currentSession,
		data: session,
		error: null,
		isPending: false
	});
}
/**
* Normalize $fetch response: `throw: true` returns data directly,
* otherwise `{ data, error }`.
*/
function normalizeSessionResponse(res) {
	if (typeof res === "object" && res !== null && "data" in res && "error" in res) return res;
	return {
		data: res,
		error: null
	};
}
function normalizeSessionData(data) {
	if (!data) return null;
	if (data.session === null && data.user === null) return null;
	return data;
}
function isSessionAtomEqual(a, b) {
	return isJsonEqual(a.data, b.data) && a.error === b.error && a.isPending === b.isPending && a.isRefetching === b.isRefetching && a.refetch === b.refetch;
}
function getSessionAtom($fetch, options) {
	const $signal = /* @__PURE__ */ atom(false);
	let flight;
	let freshUntil = 0;
	let sessionRevision = 0;
	$signal.listen(() => {
		sessionRevision++;
		freshUntil = 0;
	});
	const refetch = (queryParams) => fetchSession(queryParams);
	const session = createAuthQueryAtom({
		data: null,
		error: null,
		isPending: true,
		isRefetching: false,
		refetch
	});
	withEquality(session, isSessionAtomEqual);
	const executeSessionFetch = async (signal, queryParams) => {
		const current = session.value;
		session.set({
			...current,
			isPending: current.data === null,
			isRefetching: true,
			error: null,
			refetch
		});
		if (signal.aborted) return "aborted";
		try {
			const res = await $fetch("/get-session", {
				method: "GET",
				query: queryParams?.query,
				signal
			});
			if (signal.aborted) return "aborted";
			let { data, error } = normalizeSessionResponse(res);
			let outcome = "fresh";
			if (data?.needsRefresh) try {
				const refreshRes = await $fetch("/get-session", {
					method: "POST",
					body: {},
					signal
				});
				if (signal.aborted) return "aborted";
				({data, error} = normalizeSessionResponse(refreshRes));
			} catch {
				if (signal.aborted) return "aborted";
				outcome = "stale";
			}
			if (error) {
				const latest = session.value;
				const isUnauthorized = error?.status === 401;
				session.set({
					data: isUnauthorized ? null : latest.data,
					error,
					isPending: false,
					isRefetching: false,
					refetch
				});
				return "failed";
			}
			const sessionData = normalizeSessionData(data);
			const current = session.value;
			const stableData = current.data != null && sessionData != null && isJsonEqual(current.data, sessionData) ? current.data : sessionData;
			session.set({
				data: stableData,
				error: null,
				isPending: false,
				isRefetching: false,
				refetch
			});
			return outcome;
		} catch (fetchError) {
			if (signal.aborted) return "aborted";
			const latest = session.value;
			session.set({
				data: latest.data,
				error: fetchError,
				isPending: false,
				isRefetching: false,
				refetch
			});
			return "failed";
		}
	};
	const getFreshUntil = () => {
		const expiresAt = session.value.data?.session?.expiresAt;
		const sessionExpiresAt = expiresAt instanceof Date ? expiresAt.getTime() : Number.POSITIVE_INFINITY;
		return Math.min(Date.now() + SESSION_MOUNT_DEDUPE_INTERVAL, sessionExpiresAt);
	};
	const fetchSession = (queryParams) => {
		freshUntil = 0;
		flight?.cancel();
		const controller = new AbortController();
		const request = {
			cancel: () => controller.abort(),
			promise: Promise.resolve().then(() => {
				if (controller.signal.aborted) return "aborted";
				return executeSessionFetch(controller.signal, queryParams);
			}),
			revision: sessionRevision
		};
		flight = request;
		const settleFlight = (outcome) => {
			if (flight !== request) return;
			flight = void 0;
			if (outcome === "fresh" && request.revision === sessionRevision) freshUntil = getFreshUntil();
		};
		request.promise.then(settleFlight, () => settleFlight("failed"));
		return request.promise.then(() => void 0);
	};
	const fetchSessionOnMount = () => {
		if (flight?.revision === sessionRevision) return flight.promise.then(() => void 0);
		if (Date.now() < freshUntil) return Promise.resolve();
		return fetchSession();
	};
	let broadcastSessionUpdate = () => {};
	onMount(session, () => {
		let timeoutId;
		if (!isServer()) timeoutId = setTimeout(() => {
			fetchSessionOnMount();
		}, 0);
		const refreshManager = createSessionRefreshManager({
			fetchSession,
			shouldPollSession: () => session.value.data != null,
			sessionSignal: $signal,
			options
		});
		refreshManager.init();
		broadcastSessionUpdate = refreshManager.broadcastSessionUpdate;
		return () => {
			if (timeoutId) clearTimeout(timeoutId);
			refreshManager.cleanup();
		};
	});
	return {
		session,
		$sessionSignal: $signal,
		broadcastSessionUpdate: (trigger) => broadcastSessionUpdate(trigger)
	};
}
var resolvePublicAuthUrl = (basePath) => {
	if (typeof process === "undefined") return void 0;
	const path = basePath ?? "/api/auth";
	if (process.env.NEXT_PUBLIC_AUTH_URL) return process.env.NEXT_PUBLIC_AUTH_URL;
	if (typeof window === "undefined") {
		if (process.env.NEXTAUTH_URL) try {
			return process.env.NEXTAUTH_URL;
		} catch {}
		if (process.env.VERCEL_URL) try {
			const protocol = process.env.VERCEL_URL.startsWith("http") ? "" : "https://";
			return `${new URL(`${protocol}${process.env.VERCEL_URL}`).origin}${path}`;
		} catch {}
	}
};
var matchesSessionSignal = (path) => path === "/sign-out" || path === "/update-user" || path === "/update-session" || path === "/sign-up/email" || path === "/sign-in/email" || path === "/delete-user" || path === "/verify-email" || path === "/revoke-sessions" || path === "/revoke-session" || path === "/revoke-other-sessions" || path === "/change-email" || path === "/change-password";
var getClientConfig = (options, loadEnv) => {
	const isCredentialsSupported = "credentials" in Request.prototype;
	const baseURL = getBaseURL(options?.baseURL, options?.basePath, void 0, loadEnv) ?? resolvePublicAuthUrl(options?.basePath) ?? "/api/auth";
	const pluginsFetchPlugins = options?.plugins?.flatMap((plugin) => plugin.fetchPlugins).filter((pl) => pl !== void 0) || [];
	const lifeCyclePlugin = {
		id: "lifecycle-hooks",
		name: "lifecycle-hooks",
		hooks: {
			onSuccess: options?.fetchOptions?.onSuccess,
			onError: options?.fetchOptions?.onError,
			onRequest: options?.fetchOptions?.onRequest,
			onResponse: options?.fetchOptions?.onResponse
		}
	};
	const { onSuccess: _onSuccess, onError: _onError, onRequest: _onRequest, onResponse: _onResponse, ...restOfFetchOptions } = options?.fetchOptions || {};
	const $fetch = createFetch({
		baseURL,
		...isCredentialsSupported ? { credentials: "include" } : {},
		method: "GET",
		jsonParser(text) {
			if (!text) return null;
			return parseJSON(text, { strict: false });
		},
		customFetchImpl: fetch,
		...restOfFetchOptions,
		plugins: [
			lifeCyclePlugin,
			...restOfFetchOptions.plugins || [],
			...options?.disableDefaultFetchPlugins ? [] : [redirectPlugin],
			...pluginsFetchPlugins
		]
	});
	const { $sessionSignal, session, broadcastSessionUpdate } = getSessionAtom($fetch, options);
	let hasHydrated = false;
	const hydrateSession = (sessionData) => {
		if (hasHydrated || sessionData === null) return;
		hasHydrated = true;
		hydrateSessionAtom(session, sessionData);
	};
	const plugins = options?.plugins || [];
	let pluginsActions = {};
	const pluginsAtoms = {
		$sessionSignal,
		session
	};
	const pluginPathMethods = {
		"/sign-out": "POST",
		"/revoke-sessions": "POST",
		"/revoke-other-sessions": "POST",
		"/delete-user": "POST"
	};
	const atomListeners = [{
		signal: "$sessionSignal",
		matcher: matchesSessionSignal,
		callback(path) {
			if (path === "/sign-out") broadcastSessionUpdate("signout");
			else if (path === "/update-user" || path === "/update-session") broadcastSessionUpdate("updateUser");
		}
	}];
	for (const plugin of plugins) {
		if (plugin.getAtoms) Object.assign(pluginsAtoms, plugin.getAtoms?.($fetch));
		if (plugin.pathMethods) Object.assign(pluginPathMethods, plugin.pathMethods);
		if (plugin.atomListeners) atomListeners.push(...plugin.atomListeners);
	}
	const $store = {
		notify: (signal) => {
			pluginsAtoms[signal].set(!pluginsAtoms[signal].get());
		},
		listen: (signal, listener) => {
			pluginsAtoms[signal].subscribe(listener);
		},
		atoms: pluginsAtoms
	};
	for (const plugin of plugins) if (plugin.getActions) pluginsActions = defu(plugin.getActions?.($fetch, $store, options) ?? {}, pluginsActions);
	return {
		get baseURL() {
			return baseURL;
		},
		pluginsActions,
		pluginsAtoms,
		pluginPathMethods,
		atomListeners,
		hydrateSession,
		$sessionSignal,
		$fetch,
		$store
	};
};
function isAtom(value) {
	return typeof value === "object" && value !== null && "get" in value && typeof value.get === "function" && "lc" in value && typeof value.lc === "number";
}
function createDynamicPathProxy(routes, client, knownPathMethods, atoms, atomListeners) {
	function createProxy(path = []) {
		return new Proxy(function() {}, {
			get(_, prop) {
				if (typeof prop !== "string") return;
				if (prop === "then" || prop === "catch" || prop === "finally") return;
				const fullPath = [...path, prop];
				let current = routes;
				for (const segment of fullPath) if (current && typeof current === "object" && segment in current) current = current[segment];
				else {
					current = void 0;
					break;
				}
				if (typeof current === "function") return current;
				if (isAtom(current)) return current;
				return createProxy(fullPath);
			},
			apply: async (_, __, args) => {
				const routePath = "/" + path.map(toKebabCase).join("/");
				const arg = args[0] || {};
				const fetchOptions = args[1] || {};
				const { query, fetchOptions: argFetchOptions, ...body } = arg;
				const options = {
					...fetchOptions,
					...argFetchOptions
				};
				const method = knownPathMethods[routePath] || options.method || (Object.keys(body).length > 0 ? "POST" : "GET");
				return await client(routePath, {
					...options,
					body: isPayloadMethod(method) ? {
						...body,
						...options?.body || {}
					} : void 0,
					query: query || options?.query,
					method,
					async onSuccess(context) {
						await options?.onSuccess?.(context);
						if (!atomListeners || options.disableSignal) return;
						/**
						* We trigger listeners
						*/
						const matches = atomListeners.filter((s) => s.matcher(routePath));
						if (!matches.length) return;
						const visited = /* @__PURE__ */ new Set();
						for (const match of matches) {
							const signal = atoms[match.signal];
							if (!signal) return;
							if (visited.has(match.signal)) continue;
							visited.add(match.signal);
							/**
							* To avoid race conditions we set the signal in a setTimeout
							*/
							const val = signal.get();
							setTimeout(() => {
								signal.set(!val);
							}, 10);
							match.callback?.(routePath);
						}
					}
				});
			}
		});
	}
	return createProxy();
}
/**
* Subscribe to store changes and get store's value.
*
* Can be used with store builder too.
*
* ```js
* import { useStore } from 'nanostores/react'
*
* import { router } from '../store/router'
*
* export const Layout = () => {
*   let page = useStore(router)
*   if (page.route === 'home') {
*     return <HomePage />
*   } else {
*     return <Error404 />
*   }
* }
* ```
*
* @param store Store instance.
* @returns Store value.
*/
function useStore(store, options = {}) {
	const snapshotRef = (0, import_react.useRef)(store.get());
	const { keys, deps = [store, keys] } = options;
	const subscribe = (0, import_react.useCallback)((onChange) => {
		const emitChange = (value) => {
			if (snapshotRef.current === value) return;
			snapshotRef.current = value;
			onChange();
		};
		emitChange(store.value);
		if (keys?.length) return listenKeys(store, keys, emitChange);
		return store.listen(emitChange);
	}, deps);
	const get = () => snapshotRef.current;
	return (0, import_react.useSyncExternalStore)(subscribe, get, isAuthQueryStore(store) ? () => store.init : get);
}
function getAtomKey(str) {
	return `use${capitalizeFirstLetter(str)}`;
}
function createAuthClient(options) {
	const { pluginPathMethods, pluginsActions, pluginsAtoms, hydrateSession, $fetch, $store, atomListeners } = getClientConfig(options);
	const resolvedHooks = {};
	for (const [key, value] of Object.entries(pluginsAtoms)) resolvedHooks[getAtomKey(key)] = () => useStore(value);
	return createDynamicPathProxy({
		...pluginsActions,
		...resolvedHooks,
		hydrateSession,
		$fetch,
		$store
	}, $fetch, pluginPathMethods, pluginsAtoms, atomListeners);
}
var authClient = createAuthClient({ baseURL: typeof window === "undefined" ? void 0 : window.location.origin });
function useCurrentUserState() {
	const session = authClient.useSession();
	return (0, import_react.useMemo)(() => {
		const user = session.data?.user;
		return {
			user: user ? {
				id: user.id,
				displayName: user.name || user.email,
				primaryEmail: user.email,
				profileImageUrl: user.image ?? null
			} : null,
			isPending: session.isPending
		};
	}, [session.data, session.isPending]);
}
function UserButton() {
	const user = useCurrentUserState().user;
	const navigate = useNavigate();
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: "/login",
		className: "rounded-full border border-line px-4 py-2 text-sm",
		children: "Sign in"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "rounded-full border border-line px-4 py-2 text-sm",
		onClick: () => {
			authClient.signOut().then(() => void navigate({
				to: "/",
				search: { country: "in" }
			}));
		},
		children: [user.displayName, " · Sign out"]
	});
}
function MorphicNavbar({ items, activePath, className = "", compact = false, brand, actions, megaMenu }) {
	const [isFolded, setIsFolded] = (0, import_react.useState)(false);
	const [scrubPath, setScrubPath] = (0, import_react.useState)(null);
	const [hoveredPath, setHoveredPath] = (0, import_react.useState)(null);
	const closeTimer = (0, import_react.useRef)(null);
	const trackRef = (0, import_react.useRef)(null);
	const pointerRef = (0, import_react.useRef)({
		active: false,
		startX: 0,
		lastX: 0,
		lastTime: 0,
		velocity: 0
	});
	const active = scrubPath ?? activePath;
	const selected = items.find((item) => item.path === active) ?? items[0];
	const cancelClose = () => {
		if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
		closeTimer.current = null;
	};
	const scheduleClose = () => {
		cancelClose();
		closeTimer.current = window.setTimeout(() => setHoveredPath(null), 140);
	};
	(0, import_react.useEffect)(() => {
		if (!compact) return;
		const onScroll = () => setIsFolded(window.scrollY > 80);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [compact]);
	const itemAtPoint = (clientX) => {
		const track = trackRef.current;
		if (!track) return null;
		const elements = Array.from(track.querySelectorAll("[data-morphic-item]"));
		let nearest = null;
		for (const element of elements) {
			const box = element.getBoundingClientRect();
			const distance = Math.abs(clientX - (box.left + box.width / 2));
			if (!nearest || distance < nearest.distance) nearest = {
				path: element.dataset.morphicItem ?? "",
				distance
			};
		}
		return nearest?.path || null;
	};
	const onPointerDown = (event) => {
		if (isFolded) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		pointerRef.current = {
			active: true,
			startX: event.clientX,
			lastX: event.clientX,
			lastTime: performance.now(),
			velocity: 0
		};
		setScrubPath(itemAtPoint(event.clientX));
	};
	const onPointerMove = (event) => {
		if (!pointerRef.current.active || isFolded) return;
		const now = performance.now();
		const elapsed = Math.max(now - pointerRef.current.lastTime, 1);
		pointerRef.current.velocity = (event.clientX - pointerRef.current.lastX) / elapsed;
		pointerRef.current.lastX = event.clientX;
		pointerRef.current.lastTime = now;
		setScrubPath(itemAtPoint(event.clientX));
	};
	const onPointerUp = (event) => {
		if (!pointerRef.current.active || isFolded) return;
		pointerRef.current.active = false;
		const currentIndex = Math.max(items.findIndex((item) => item.path === (scrubPath ?? activePath)), 0);
		const direction = Math.abs(pointerRef.current.velocity) > .55 ? pointerRef.current.velocity > 0 ? 1 : -1 : 0;
		const projectedIndex = Math.min(Math.max(currentIndex + direction, 0), items.length - 1);
		const targetPath = direction ? items[projectedIndex].path : itemAtPoint(event.clientX) ?? activePath;
		const target = items.find((item) => item.path === targetPath) ?? selected;
		setScrubPath(null);
		target?.onNavigate();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		layout: true,
		className: `relative select-none ${className}`,
		initial: false,
		animate: { width: isFolded ? 54 : "auto" },
		transition: {
			type: "spring",
			stiffness: 420,
			damping: 34
		},
		children: [isFolded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": `Open navigation, current section ${selected?.name ?? "Home"}`,
			className: "grid size-11 place-items-center rounded-full bg-surface px-3 text-xs font-medium text-fg shadow-[0_8px_30px_rgb(0_0_0/0.08)] ring-1 ring-line/60",
			onClick: () => setIsFolded(false),
			children: selected?.name.slice(0, 1)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: trackRef,
			role: "navigation",
			"aria-label": "Primary",
			className: "flex items-center gap-1 rounded-full bg-surface/90 p-1 shadow-[0_8px_30px_rgb(0_0_0/0.08)] ring-1 ring-line/60 backdrop-blur-xl",
			onPointerDown,
			onPointerMove,
			onPointerUp,
			onPointerCancel: onPointerUp,
			children: [
				brand ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shrink-0 px-3",
					onPointerDown: (event) => event.stopPropagation(),
					children: brand
				}) : null,
				items.map((item) => {
					const isActive = item.path === active;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative",
						onMouseEnter: () => {
							cancelClose();
							setHoveredPath(item.path);
						},
						onMouseLeave: scheduleClose,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-morphic-item": item.path,
							"aria-current": isActive ? "page" : void 0,
							"aria-haspopup": megaMenu ? "menu" : void 0,
							"aria-expanded": megaMenu ? hoveredPath === item.path : void 0,
							className: `relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 sm:px-4 ${isActive ? "text-bg" : "text-muted hover:text-fg"}`,
							onFocus: () => {
								cancelClose();
								setHoveredPath(item.path);
							},
							onBlur: scheduleClose,
							onClick: (event) => {
								event.stopPropagation();
								item.onNavigate();
							},
							children: [isActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								layoutId: "currentx-morphic-active",
								className: "absolute inset-0 rounded-full bg-fg",
								transition: {
									type: "spring",
									stiffness: 460,
									damping: 34
								}
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "relative z-10",
								children: item.name
							})]
						})
					}, item.path);
				}),
				actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "ml-1 flex shrink-0 items-center gap-1",
					onPointerDown: (event) => event.stopPropagation(),
					children: actions
				}) : null
			]
		}), megaMenu && hoveredPath ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: {
				opacity: 0,
				y: -8,
				scale: .985
			},
			animate: {
				opacity: 1,
				y: 0,
				scale: 1
			},
			transition: {
				type: "spring",
				stiffness: 380,
				damping: 30
			},
			className: "absolute top-[calc(100%+0.75rem)] left-1/2 z-50 w-[min(64rem,calc(100vw-2rem))] -translate-x-1/2",
			role: "menu",
			onMouseEnter: cancelClose,
			onMouseLeave: scheduleClose,
			children: megaMenu(hoveredPath)
		}) : null]
	});
}
function MegaMenu({ label, description, columns, publishers, featured, publisherHref, articleHref, itemHref }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "cx-card-shadow grid gap-5 rounded-[1.5rem] border border-line bg-bg p-5 text-fg sm:grid-cols-[1fr_1fr_18rem] sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 sm:col-span-2 sm:grid-cols-2",
				children: [columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.14em] text-muted",
					children: column.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-2",
					children: column.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: itemHref(item),
						className: "group block rounded-xl px-2 py-1.5 transition-colors hover:bg-surface",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium text-fg",
							children: item
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-0.5 block text-xs text-muted",
							children: ["Explore ", item.toLowerCase()]
						})]
					}) }, item))
				})] }, column.title)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sm:col-span-2 border-t border-line pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-medium uppercase tracking-[0.14em] text-muted",
						children: ["Publishers in ", label.toLowerCase()]
					}), publishers.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: publishers.map((publisher) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: publisherHref(publisher),
							className: "rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-fg transition-colors hover:border-fg hover:bg-bg",
							title: [publisher.url, publisher.country].filter(Boolean).join(" · ") || publisher.name,
							children: publisher.name
						}, publisher.key))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "Publishers will appear after this feed loads."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "cx-card-shadow overflow-hidden rounded-2xl border border-line bg-surface",
				children: featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: articleHref(featured),
					className: "group block h-full",
					children: [featured.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: featured.imageUrl,
						alt: "",
						className: "aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "aspect-[16/9] bg-line" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: featured.source || "Publisher"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 line-clamp-3 text-base font-semibold leading-snug text-fg",
								children: featured.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-5 inline-flex text-sm font-medium text-fg",
								children: ["Read story ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2",
									"aria-hidden": "true",
									children: "→"
								})]
							})
						]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex min-h-56 items-center p-5 text-sm text-muted",
					children: "No featured story is available for this feed yet."
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sr-only",
				children: description
			})
		]
	});
}
var ThemeContext = (0, import_react.createContext)({
	theme: "light",
	setTheme: () => {}
});
function useTheme() {
	return (0, import_react.useContext)(ThemeContext);
}
function ThemeProvider({ children }) {
	const [theme, setThemeState] = (0, import_react.useState)("light");
	(0, import_react.useEffect)(() => {
		const next = localStorage.getItem("currentx-theme") === "dark" || document.documentElement.classList.contains("dark") ? "dark" : "light";
		document.documentElement.classList.toggle("dark", next === "dark");
		document.documentElement.style.colorScheme = next;
		setThemeState(next);
	}, []);
	const setTheme = (next) => {
		localStorage.setItem("currentx-theme", next);
		document.documentElement.classList.toggle("dark", next === "dark");
		document.documentElement.style.colorScheme = next;
		setThemeState(next);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value: {
			theme,
			setTheme
		},
		children
	});
}
var BookmarkContext = (0, import_react.createContext)({
	has: () => false,
	toggle: async () => {},
	pendingId: null,
	note: null,
	bookmarks: []
});
function useBookmarks() {
	return (0, import_react.useContext)(BookmarkContext);
}
function BookmarkProvider({ children }) {
	const [ids, setIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [bookmarks, setBookmarks] = (0, import_react.useState)([]);
	const [pendingId, setPendingId] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		Promise.all([listBookmarkIds(), listBookmarks()]).then(([savedIds, saved]) => {
			setIds(new Set(savedIds));
			setBookmarks(saved);
		}).catch(() => void 0);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!note) return;
		const timer = window.setTimeout(() => setNote(null), 4e3);
		return () => window.clearTimeout(timer);
	}, [note]);
	const api = (0, import_react.useMemo)(() => ({
		has: (id) => ids.has(id),
		pendingId,
		note,
		bookmarks,
		toggle: async (article) => {
			const id = article.id;
			setPendingId(id);
			try {
				const isSaved = await toggleBookmark({ data: {
					...article,
					savedLabel: "recently"
				} });
				const [nextIds, next] = await Promise.all([listBookmarkIds(), listBookmarks()]);
				setBookmarks(next);
				setIds(new Set(nextIds));
				setNote(isSaved ? "Story saved." : "Story removed from saved stories.");
			} catch (error) {
				setNote(error instanceof Error ? error.message : "Could not update that save.");
			} finally {
				setPendingId(null);
			}
		}
	}), [
		bookmarks,
		ids,
		note,
		pendingId
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkContext.Provider, {
		value: api,
		children
	});
}
var MEGA_MENUS = {
	"/": {
		label: "Home",
		description: "A quick view of the stories shaping the current feed.",
		feedKey: "home",
		route: "/",
		columns: [{
			title: "Explore",
			items: ["Top Stories", "Latest Updates"]
		}, {
			title: "Now",
			items: ["Trending News", "Publishers"]
		}]
	},
	"/category/general": {
		label: "India",
		description: "National stories and the publishers appearing in the India feed.",
		feedKey: "general",
		route: "/category/general",
		columns: [{
			title: "India",
			items: ["National News", "Politics"]
		}, {
			title: "Economy",
			items: ["Economy", "Latest Updates"]
		}]
	},
	"/category/world": {
		label: "World",
		description: "Global affairs, international politics, and world economy coverage.",
		feedKey: "world",
		route: "/category/world",
		columns: [{
			title: "Global",
			items: ["Global Affairs", "International Politics"]
		}, {
			title: "Economy",
			items: ["World Economy", "Latest Updates"]
		}]
	},
	"/category/technology": {
		label: "Technology",
		description: "The ideas, tools, and risks changing how we live and work.",
		feedKey: "technology",
		route: "/category/technology",
		columns: [{
			title: "Explore",
			items: ["Artificial Intelligence", "Gadgets"]
		}, {
			title: "Build",
			items: ["Software", "Cybersecurity"]
		}]
	},
	"/category/business": {
		label: "Business",
		description: "Markets, startups, finance, and the economy in motion.",
		feedKey: "business",
		route: "/category/business",
		columns: [{
			title: "Markets",
			items: ["Markets", "Economy"]
		}, {
			title: "Build",
			items: ["Startups", "Finance"]
		}]
	}
};
var NewsSourcesContext = (0, import_react.createContext)({
	feeds: {},
	replaceFeed: () => {}
});
function useNewsSources() {
	return (0, import_react.useContext)(NewsSourcesContext);
}
function NewsSourcesProvider({ children }) {
	const [feeds, setFeeds] = (0, import_react.useState)({});
	const replaceFeed = (0, import_react.useCallback)((key, articles) => setFeeds((current) => ({
		...current,
		[key]: articles
	})), []);
	const api = (0, import_react.useMemo)(() => ({
		feeds,
		replaceFeed
	}), [feeds, replaceFeed]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsSourcesContext.Provider, {
		value: api,
		children
	});
}
function ThemeToggle() {
	const { setTheme } = useTheme();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-label": "Switch theme",
		className: "grid size-11 place-items-center rounded-full text-fg",
		onClick: () => setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "hidden size-5 dark:block" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-5 dark:hidden" })]
	});
}
function Shell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsSourcesProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#content",
				className: "sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "content",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	}) }) }) });
}
function SiteHeader() {
	const location = useRouterState({ select: (state) => state.location });
	const pathname = location.pathname;
	const navigate = useNavigate();
	const { feeds } = useNewsSources();
	const activeNavPath = pathname === "/" ? "/" : pathname.startsWith("/category/") ? pathname : "/";
	const [open, setOpen] = (0, import_react.useState)(false);
	const note = useBookmarks().note;
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onKey = (event) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = previous;
			window.removeEventListener("keydown", onKey);
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto flex min-h-14 max-w-page items-center px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MorphicNavbar, {
					className: "mx-auto hidden translate-y-2 lg:block",
					activePath: activeNavPath,
					brand: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						search: { country: "in" },
						className: "cx-display text-lg",
						children: "CurrentX"
					}),
					items: [
						{
							name: "Home",
							path: "/",
							onNavigate: () => void navigate({
								to: "/",
								search: { country: "in" }
							})
						},
						{
							name: "India",
							path: "/category/general",
							onNavigate: () => void navigate({
								to: "/category/$slug",
								params: { slug: "general" },
								search: { country: "in" }
							})
						},
						{
							name: "World",
							path: "/category/world",
							onNavigate: () => void navigate({
								to: "/category/$slug",
								params: { slug: "world" },
								search: { country: "in" }
							})
						},
						{
							name: "Technology",
							path: "/category/technology",
							onNavigate: () => void navigate({
								to: "/category/$slug",
								params: { slug: "technology" },
								search: { country: "in" }
							})
						},
						{
							name: "Business",
							path: "/category/business",
							onNavigate: () => void navigate({
								to: "/category/$slug",
								params: { slug: "business" },
								search: { country: "in" }
							})
						}
					],
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderSearch, { className: "block" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})
					] }),
					megaMenu: (path) => {
						const config = MEGA_MENUS[path];
						if (!config) return null;
						const articles = feeds[config.feedKey] ?? [];
						const country = typeof location.search.country === "string" ? location.search.country : "in";
						const queryHref = (item) => `/search?q=${encodeURIComponent(item)}&country=${encodeURIComponent(country)}&page=1`;
						const publisherHref = (publisher) => {
							const params = new URLSearchParams({
								country,
								publisher: publisher.key
							});
							return `${config.route}?${params.toString()}`;
						};
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MegaMenu, {
							label: config.label,
							description: config.description,
							columns: config.columns,
							publishers: publishersFromArticles(articles),
							featured: articles[0] ?? null,
							publisherHref,
							articleHref: (article) => `/article/${article.id}`,
							itemHref: queryHref
						});
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex w-full items-center justify-between gap-2 lg:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						search: { country: "in" },
						className: "cx-display shrink-0 px-1 text-lg",
						children: "CurrentX"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/search",
								search: {
									q: "",
									country: "in",
									page: 1
								},
								"aria-label": "Search",
								className: "grid size-11 place-items-center xl:hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "grid size-11 place-items-center xl:hidden",
								"aria-label": open ? "Close menu" : "Open menu",
								"aria-expanded": open,
								onClick: () => setOpen((value) => !value),
								children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
							})
						]
					})]
				})]
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "border-t border-line px-4 py-2 text-center text-sm text-muted",
				role: "status",
				children: note
			}) : null,
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 overflow-y-auto bg-bg xl:hidden",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Menu",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-h-14 items-center justify-between px-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "cx-display text-lg",
						children: "CurrentX"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "grid size-11 place-items-center",
						"aria-label": "Close menu",
						onClick: () => setOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "px-6 pt-4",
					"aria-label": "Mobile",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							search: { country: "in" },
							className: "block border-b border-line py-4 text-3xl cx-display",
							children: "Top Stories"
						}),
						CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/category/$slug",
							params: { slug: item.slug },
							search: { country: "in" },
							className: "block border-b border-line py-4 text-3xl cx-display",
							children: item.label
						}, item.slug)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/search",
							search: {
								q: "",
								country: "in",
								page: 1
							},
							className: "block border-b border-line py-4 text-3xl cx-display",
							children: "Search"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/library",
							search: { tab: "saved" },
							className: "block border-b border-line py-4 text-3xl cx-display",
							children: "Library"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/settings",
							className: "block border-b border-line py-4 text-3xl cx-display",
							children: "Settings"
						})
					]
				})]
			}) : null
		]
	});
}
function HeaderSearch({ className = "" }) {
	const [value, setValue] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		role: "search",
		className,
		onSubmit: (event) => {
			event.preventDefault();
			const anchor = event.currentTarget.querySelector("a");
			if (anchor instanceof HTMLAnchorElement) anchor.click();
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "relative block",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Search news"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value,
					onChange: (event) => setValue(event.target.value),
					placeholder: "Search",
					className: "h-9 w-40 rounded-full border border-transparent bg-surface pr-3 pl-9 text-sm text-fg placeholder:text-muted transition-[width,background-color,border-color,box-shadow] duration-300 ease-out focus-visible:w-56 focus-visible:border-line focus-visible:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/20"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/search",
			search: {
				q: value.trim(),
				country: "in",
				page: 1
			},
			className: "sr-only",
			children: "Submit search"
		})]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-20 border-t border-line",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-page gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "cx-display text-lg",
					children: "CurrentX"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "cx-pretty mt-3 max-w-xs text-sm text-muted",
					children: "A quiet place to read what is happening, then continue at the original publisher."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "Explore"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						search: { country: "in" },
						className: "hover:underline",
						children: "Top Stories"
					}) }), CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/category/$slug",
						params: { slug: item.slug },
						search: { country: "in" },
						className: "hover:underline",
						children: item.label
					}) }, item.slug))]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "Library"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/library",
							search: { tab: "saved" },
							className: "hover:underline",
							children: "Saved stories"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/library",
							search: { tab: "history" },
							className: "hover:underline",
							children: "Reading history"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/settings",
							className: "hover:underline",
							children: "Settings"
						}) })
					]
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto max-w-page px-4 py-6 text-xs leading-5 text-muted",
				children: "Stories are publisher summaries from public feeds, not the full article. CurrentX does not rewrite them. Copyright remains with the original newsrooms."
			})
		})]
	});
}
function Status({ title, body, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-lg px-4 py-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "cx-display text-4xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "cx-pretty mt-3 text-muted",
				children: body
			}),
			action ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: action
			}) : null
		]
	});
}
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var styles_default = "/assets/styles-BFX4LGM-.css";
var Route$8 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "CurrentX" },
			{
				name: "description",
				content: "CurrentX is a quiet news reader for featured stories, sections, search, and a personal library."
			},
			{
				name: "theme-color",
				content: "#f5f5f7"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: Root
});
function Root() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		className: "font-sans antialiased",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: THEME_BOOT } }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var getHome = createServerFn({ method: "GET" }).validator((input) => ({
	refresh: Boolean(input?.refresh),
	country: input?.country && isCountryCode(input.country) ? input.country : "in"
})).handler(createSsrRpc("ea25c77dd0d1350da2cbc3b5a87999164333b6646378efad8c48e039b5ea7bc5"));
var getCategory = createServerFn({ method: "GET" }).validator((input) => ({
	slug: (input?.slug ?? "").slice(0, 40),
	country: input?.country && isCountryCode(input.country) ? input.country : "in"
})).handler(createSsrRpc("02dba4e1d4da82ad46f46fb2bdc417c2b53c44da287c3c5dceca9649228be540"));
var searchNews = createServerFn({ method: "GET" }).validator((input) => ({
	q: (input?.q ?? "").replace(/\s+/g, " ").trim().slice(0, 200),
	country: input?.country && isCountryCode(input.country) ? input.country : "in",
	page: Number.isFinite(input?.page) ? Math.min(100, Math.max(1, Math.trunc(input?.page))) : 1
})).handler(createSsrRpc("3055c68053403ff32fb678ea15a2e004208b64d5aa1ba85d3c36d6a045e6a3b0"));
var getArticle = createServerFn({ method: "GET" }).validator((input) => ({ id: (input?.id ?? "").slice(0, 40) })).handler(createSsrRpc("671960726b70c082d3cc692720b29ee4a066a6f8a423c42c19928540f4d79724"));
var $$splitComponentImporter$6 = () => import("./routes-BqiXs-cN.mjs");
var Route$7 = createFileRoute("/")({
	validateSearch: (search) => ({
		country: typeof search.country === "string" && isCountryCode(search.country) ? search.country : "in",
		...typeof search.publisher === "string" ? { publisher: search.publisher } : {}
	}),
	loaderDeps: ({ search }) => ({ country: search.country }),
	loader: ({ deps }) => getHome({ data: {
		refresh: false,
		country: deps.country
	} }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./library--nTatQ9E.mjs");
var Route$6 = createFileRoute("/library")({
	validateSearch: (search) => ({ tab: search.tab === "history" ? "history" : "saved" }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./login-D0kANZAu.mjs");
var Route$5 = createFileRoute("/login")({
	validateSearch: (search) => ({ mode: search.mode === "signup" ? "signup" : "signin" }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./search-BA62ymVd.mjs");
var Route$4 = createFileRoute("/search")({
	validateSearch: (search) => ({
		q: typeof search.q === "string" ? search.q.slice(0, 120) : "",
		country: typeof search.country === "string" && isCountryCode(search.country) ? search.country : "in",
		page: typeof search.page === "number" && Number.isFinite(search.page) ? Math.max(1, Math.trunc(search.page)) : 1,
		...typeof search.publisher === "string" ? { publisher: search.publisher } : {}
	}),
	loaderDeps: ({ search }) => ({
		q: search.q,
		country: search.country,
		page: search.page
	}),
	loader: ({ deps }) => searchNews({ data: {
		q: deps.q,
		country: deps.country,
		page: deps.page
	} }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./settings-BuX7zxW3.mjs");
var Route$3 = createFileRoute("/settings")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("../_id-B_xP9jHD.mjs");
var Route$2 = createFileRoute("/article/$id")({
	loader: ({ params }) => getArticle({ data: { id: params.id } }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_slug-BywQheJM.mjs");
var Route$1 = createFileRoute("/category/$slug")({
	validateSearch: (search) => ({
		country: typeof search.country === "string" && isCountryCode(search.country) ? search.country : "in",
		...typeof search.publisher === "string" ? { publisher: search.publisher } : {}
	}),
	loaderDeps: ({ search }) => ({ country: search.country }),
	loader: ({ params, deps }) => getCategory({ data: {
		slug: params.slug,
		country: deps.country
	} }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
var rootRouteChildren = {
	IndexRoute: Route$7.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$8
	}),
	LibraryRoute: Route$6.update({
		id: "/library",
		path: "/library",
		getParentRoute: () => Route$8
	}),
	LoginRoute: Route$5.update({
		id: "/login",
		path: "/login",
		getParentRoute: () => Route$8
	}),
	SearchRoute: Route$4.update({
		id: "/search",
		path: "/search",
		getParentRoute: () => Route$8
	}),
	SettingsRoute: Route$3.update({
		id: "/settings",
		path: "/settings",
		getParentRoute: () => Route$8
	}),
	ArticleIdRoute: Route$2.update({
		id: "/article/$id",
		path: "/article/$id",
		getParentRoute: () => Route$8
	}),
	CategorySlugRoute: Route$1.update({
		id: "/category/$slug",
		path: "/category/$slug",
		getParentRoute: () => Route$8
	}),
	ApiAuthSplatRoute: Route.update({
		id: "/api/auth/$",
		path: "/api/auth/$",
		getParentRoute: () => Route$8
	})
};
var routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { Route$5 as a, getHome as c, useNewsSources as d, useTheme as f, recordRead as g, listHistory as h, Route$4 as i, Status as l, clearHistory as m, Route$1 as n, Route$6 as o, authClient as p, Route$2 as r, Route$7 as s, router_exports as t, useBookmarks as u };
