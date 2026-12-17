(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/search/search-trigger.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SearchTrigger",
    ()=>SearchTrigger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/analytics.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$log$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/log-client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$load$2d$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search/load-index.ts [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const SearchDialog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/src/components/search/search-dialog.tsx [app-client] (ecmascript, next/dynamic entry, async loader)"), {
    loadableGenerated: {
        modules: [
            "[project]/src/components/search/search-dialog.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false
});
_c = SearchDialog;
function prefetchDialogAndIndex() {
    void __turbopack_context__.A("[project]/src/components/search/search-dialog.tsx [app-client] (ecmascript, async loader)");
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$load$2d$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadSearchIndex"])().catch(()=>{
    // Retry will handle errors when dialog opens
    });
}
function SearchTrigger() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hasOpened, setHasOpened] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [shortcutLabel, setShortcutLabel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SearchTrigger.useEffect": ()=>{
            const isMac = typeof navigator !== 'undefined' && /Mac|iPod|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
            setShortcutLabel(isMac ? '⌘ K' : 'Ctrl K');
        }
    }["SearchTrigger.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SearchTrigger.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            if (typeof window.requestIdleCallback === 'function') {
                const idleId = window.requestIdleCallback({
                    "SearchTrigger.useEffect.idleId": ()=>{
                        prefetchDialogAndIndex();
                    }
                }["SearchTrigger.useEffect.idleId"]);
                return ({
                    "SearchTrigger.useEffect": ()=>{
                        window.cancelIdleCallback(idleId);
                    }
                })["SearchTrigger.useEffect"];
            }
            const timer = globalThis.setTimeout(prefetchDialogAndIndex, 1500);
            return ({
                "SearchTrigger.useEffect": ()=>globalThis.clearTimeout(timer)
            })["SearchTrigger.useEffect"];
        }
    }["SearchTrigger.useEffect"], []);
    const openWithMethod = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "SearchTrigger.useCallback[openWithMethod]": (method)=>{
            setHasOpened(true);
            setOpen({
                "SearchTrigger.useCallback[openWithMethod]": (prev)=>{
                    const next = !prev;
                    if (next) {
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["track"])('search_open', {
                            method
                        });
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$log$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logSearchEvent"])({
                            type: 'search_open',
                            method
                        });
                    }
                    return next;
                }
            }["SearchTrigger.useCallback[openWithMethod]"]);
        }
    }["SearchTrigger.useCallback[openWithMethod]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SearchTrigger.useEffect": ()=>{
            const onKeyDown = {
                "SearchTrigger.useEffect.onKeyDown": (event)=>{
                    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
                        event.preventDefault();
                        openWithMethod('keyboard');
                    }
                }
            }["SearchTrigger.useEffect.onKeyDown"];
            window.addEventListener('keydown', onKeyDown);
            return ({
                "SearchTrigger.useEffect": ()=>{
                    window.removeEventListener('keydown', onKeyDown);
                }
            })["SearchTrigger.useEffect"];
        }
    }["SearchTrigger.useEffect"], [
        openWithMethod
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>openWithMethod('button'),
                onPointerEnter: prefetchDialogAndIndex,
                onFocus: prefetchDialogAndIndex,
                "aria-label": "Open global search",
                className: "inline-flex h-9 items-center gap-2.5 rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-600 transition-colors hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 whitespace-nowrap shrink-0 cursor-pointer",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                        className: "h-3.5 w-3.5 text-neutral-500",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/search/search-trigger.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs font-medium text-neutral-700",
                        children: "Search"
                    }, void 0, false, {
                        fileName: "[project]/src/components/search/search-trigger.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                        "aria-hidden": "true",
                        className: "hidden sm:inline-flex min-w-[3.25rem] justify-center rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-neutral-500",
                        children: shortcutLabel || '\u00A0'
                    }, void 0, false, {
                        fileName: "[project]/src/components/search/search-trigger.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/search/search-trigger.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            hasOpened && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchDialog, {
                open: open,
                onOpenChange: setOpen
            }, void 0, false, {
                fileName: "[project]/src/components/search/search-trigger.tsx",
                lineNumber: 97,
                columnNumber: 21
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/search/search-trigger.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
_s(SearchTrigger, "ydaKec3T8hkSRQHOijMvXsM/1AY=");
_c1 = SearchTrigger;
var _c, _c1;
__turbopack_context__.k.register(_c, "SearchDialog");
__turbopack_context__.k.register(_c1, "SearchTrigger");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/site/site-header.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SiteHeader",
    ()=>SiteHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$search$2f$search$2d$trigger$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/search/search-trigger.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const NAV_ITEMS = [
    {
        id: 'services',
        label: 'Services',
        href: '/services',
        children: [
            {
                label: 'All Services',
                href: '/services',
                description: 'Engineering practices and delivery model'
            },
            {
                label: 'SaaS Web Apps',
                href: '/services/saas-web-apps',
                description: 'Multi-tenant Next.js and TypeScript platforms'
            },
            {
                label: 'AI Automation',
                href: '/services/ai-automation',
                description: 'Deterministic pipelines and grounded AI agents'
            },
            {
                label: 'Technical SEO',
                href: '/services/technical-seo',
                description: 'Crawl architecture, Core Web Vitals, and schema'
            },
            {
                label: 'Mobile Apps',
                href: '/services/mobile-apps',
                description: 'Cross-platform iOS and Android apps'
            }
        ]
    },
    {
        id: 'products',
        label: 'Products',
        href: '/products',
        children: [
            {
                label: 'All Products',
                href: '/products',
                description: 'Focused software tools for operations teams'
            },
            {
                label: 'Analytics Hub',
                href: '/products/analytics-hub',
                description: 'Unified product and revenue telemetry'
            },
            {
                label: 'Review Assistant',
                href: '/products/review-assistant',
                description: 'Customer feedback tagging and reply drafts'
            },
            {
                label: 'Property Manager',
                href: '/products/property-manager',
                description: 'Leases, maintenance dispatch, and statements'
            }
        ]
    },
    {
        id: 'work',
        label: 'Work',
        href: '/case-studies',
        children: [
            {
                label: 'Case Studies',
                href: '/case-studies',
                description: 'Documented launches and measurable outcomes'
            },
            {
                label: 'Logistics Dashboard',
                href: '/case-studies/logistics-dashboard',
                description: 'Regional fleet dispatch portal with Nginx'
            },
            {
                label: 'Retail Chatbot',
                href: '/case-studies/retail-chatbot',
                description: 'Grounded order-lookup support assistant'
            },
            {
                label: 'Fellowship Program',
                href: '/program',
                description: '12-week paid engineering apprenticeship'
            },
            {
                label: 'Journal & Blog',
                href: '/blog',
                description: 'Technical essays on stack, AI, and SEO'
            }
        ]
    },
    {
        id: 'about',
        label: 'About',
        href: '/about'
    },
    {
        id: 'contact',
        label: 'Contact',
        href: '/contact'
    }
];
function SiteHeader() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [openDropdown, setOpenDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [mobileOpen, setMobileOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const navRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SiteHeader.useEffect": ()=>{
            setOpenDropdown(null);
            setMobileOpen(false);
        }
    }["SiteHeader.useEffect"], [
        pathname
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SiteHeader.useEffect": ()=>{
            const onPointerDown = {
                "SiteHeader.useEffect.onPointerDown": (event)=>{
                    if (navRef.current && !navRef.current.contains(event.target)) {
                        setOpenDropdown(null);
                    }
                }
            }["SiteHeader.useEffect.onPointerDown"];
            const onKeyDown = {
                "SiteHeader.useEffect.onKeyDown": (event)=>{
                    if (event.key === 'Escape') {
                        setOpenDropdown(null);
                        setMobileOpen(false);
                    }
                }
            }["SiteHeader.useEffect.onKeyDown"];
            document.addEventListener('mousedown', onPointerDown);
            document.addEventListener('keydown', onKeyDown);
            return ({
                "SiteHeader.useEffect": ()=>{
                    document.removeEventListener('mousedown', onPointerDown);
                    document.removeEventListener('keydown', onKeyDown);
                }
            })["SiteHeader.useEffect"];
        }
    }["SiteHeader.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "text-base font-semibold tracking-tight text-neutral-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm",
                        children: "Brightlane Labs"
                    }, void 0, false, {
                        fileName: "[project]/src/components/site/site-header.tsx",
                        lineNumber: 160,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        ref: navRef,
                        "aria-label": "Primary navigation",
                        className: "hidden md:flex items-center gap-6",
                        children: NAV_ITEMS.map((item)=>{
                            const isActive = item.href === pathname || item.href !== '/' && pathname.startsWith(`${item.href}/`);
                            if (!item.children) {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    className: `text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm ${isActive ? 'text-neutral-950 underline underline-offset-4' : 'text-neutral-600'}`,
                                    children: item.label
                                }, item.id, false, {
                                    fileName: "[project]/src/components/site/site-header.tsx",
                                    lineNumber: 179,
                                    columnNumber: 17
                                }, this);
                            }
                            const isOpen = openDropdown === item.id;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative",
                                onMouseEnter: ()=>setOpenDropdown(item.id),
                                onMouseLeave: ()=>setOpenDropdown(null),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-expanded": isOpen,
                                        "aria-haspopup": "true",
                                        onClick: ()=>setOpenDropdown((prev)=>prev === item.id ? null : item.id),
                                        className: `inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm cursor-pointer ${isActive ? 'text-neutral-950' : 'text-neutral-600'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: item.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/site/site-header.tsx",
                                                lineNumber: 210,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                className: `h-3.5 w-3.5 text-neutral-400 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`,
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/site/site-header.tsx",
                                                lineNumber: 211,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/site/site-header.tsx",
                                        lineNumber: 199,
                                        columnNumber: 17
                                    }, this),
                                    isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute left-0 top-full pt-1 w-72 z-50",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "rounded-xl border border-neutral-200 bg-white p-2 shadow-lg",
                                            children: item.children.map((child)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: child.href,
                                                    onClick: ()=>setOpenDropdown(null),
                                                    className: "block rounded-lg px-3 py-2 transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-sm font-medium text-neutral-900",
                                                            children: child.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/site/site-header.tsx",
                                                            lineNumber: 229,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs text-neutral-500",
                                                            children: child.description
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/site/site-header.tsx",
                                                            lineNumber: 232,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, child.href, true, {
                                                    fileName: "[project]/src/components/site/site-header.tsx",
                                                    lineNumber: 223,
                                                    columnNumber: 25
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/site/site-header.tsx",
                                            lineNumber: 221,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/site/site-header.tsx",
                                        lineNumber: 220,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, item.id, true, {
                                fileName: "[project]/src/components/site/site-header.tsx",
                                lineNumber: 193,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/site/site-header.tsx",
                        lineNumber: 167,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 shrink-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$search$2f$search$2d$trigger$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SearchTrigger"], {}, void 0, false, {
                                fileName: "[project]/src/components/site/site-header.tsx",
                                lineNumber: 246,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": mobileOpen ? 'Close navigation menu' : 'Open navigation menu',
                                "aria-expanded": mobileOpen,
                                onClick: ()=>setMobileOpen((prev)=>!prev),
                                className: "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 md:hidden cursor-pointer",
                                children: mobileOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/site/site-header.tsx",
                                    lineNumber: 255,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                    className: "h-4 w-4",
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/site/site-header.tsx",
                                    lineNumber: 257,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/site-header.tsx",
                                lineNumber: 247,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/site/site-header.tsx",
                        lineNumber: 245,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/site/site-header.tsx",
                lineNumber: 159,
                columnNumber: 7
            }, this),
            mobileOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-neutral-200 bg-white px-4 py-4 md:hidden max-h-[80vh] overflow-y-auto",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Mobile navigation",
                    className: "space-y-4",
                    children: NAV_ITEMS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    onClick: ()=>setMobileOpen(false),
                                    className: "block text-sm font-semibold text-neutral-950 py-1",
                                    children: item.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/site/site-header.tsx",
                                    lineNumber: 268,
                                    columnNumber: 17
                                }, this),
                                item.children && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-1 border-l border-neutral-200 pl-3",
                                    children: item.children.map((child)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: child.href,
                                            onClick: ()=>setMobileOpen(false),
                                            className: "block py-1 text-sm text-neutral-600 hover:text-neutral-950",
                                            children: child.label
                                        }, child.href, false, {
                                            fileName: "[project]/src/components/site/site-header.tsx",
                                            lineNumber: 278,
                                            columnNumber: 23
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/site/site-header.tsx",
                                    lineNumber: 276,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, item.id, true, {
                            fileName: "[project]/src/components/site/site-header.tsx",
                            lineNumber: 267,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/site/site-header.tsx",
                    lineNumber: 265,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/site/site-header.tsx",
                lineNumber: 264,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/site/site-header.tsx",
        lineNumber: 158,
        columnNumber: 5
    }, this);
}
_s(SiteHeader, "04smUzIiwbzs8h75Aumz/+jsEnM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = SiteHeader;
var _c;
__turbopack_context__.k.register(_c, "SiteHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/analytics.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "sanitizeQueryForLog",
    ()=>sanitizeQueryForLog,
    "track",
    ()=>track
]);
function sanitizeQueryForLog(rawQuery) {
    const trimmed = rawQuery.trim();
    if (!trimmed) {
        return null;
    }
    if (trimmed.includes('@') || /\d{8,}/.test(trimmed)) {
        return null;
    }
    return trimmed.slice(0, 100);
}
function track(event, params = {}) {
    try {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const cleanParams = {
            ...params
        };
        if (typeof cleanParams.query === 'string') {
            const sanitized = sanitizeQueryForLog(cleanParams.query);
            if (sanitized === null) {
                return;
            }
            cleanParams.query = sanitized;
        }
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            event,
            ...cleanParams
        });
    } catch  {
    // Analytics must never throw or disrupt the UI
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/log-client.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getSessionId",
    ()=>getSessionId,
    "logSearchEvent",
    ()=>logSearchEvent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/analytics.ts [app-client] (ecmascript)");
;
const SESSION_STORAGE_KEY = 'brightlane_search_session_id';
let fallbackSessionId = null;
function generateUuid() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    // RFC 4122 v4 fallback
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char)=>{
        const r = Math.floor(Math.random() * 16);
        const v = char === 'x' ? r : r & 0x3 | 0x8;
        return v.toString(16);
    });
}
function getSessionId() {
    if (fallbackSessionId) {
        return fallbackSessionId;
    }
    try {
        if (("TURBOPACK compile-time value", "object") !== 'undefined' && window.sessionStorage) {
            const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
            if (existing) {
                fallbackSessionId = existing;
                return existing;
            }
            const created = generateUuid();
            window.sessionStorage.setItem(SESSION_STORAGE_KEY, created);
            fallbackSessionId = created;
            return created;
        }
    } catch  {
    // Ignore storage errors in restricted contexts
    }
    fallbackSessionId = generateUuid();
    return fallbackSessionId;
}
function logSearchEvent(input) {
    try {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const payload = {
            ...input,
            sessionId: getSessionId()
        };
        if (typeof payload.query === 'string') {
            const sanitized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeQueryForLog"])(payload.query);
            if (sanitized === null) {
                return;
            }
            payload.query = sanitized;
        }
        void fetch('/api/search-log', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload),
            keepalive: true
        }).catch(()=>{
        // Fire-and-forget: never disrupt the UI
        });
    } catch  {
    // Fire-and-forget: never disrupt the UI
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/search/engine.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createSearchEngine",
    ()=>createSearchEngine,
    "search",
    ()=>search
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$minisearch$2f$dist$2f$es$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/minisearch/dist/es/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$intents$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search/intents.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$normalize$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search/normalize.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$snippet$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search/snippet.ts [app-client] (ecmascript)");
;
;
;
;
const FIELD_BOOSTS = {
    title: 4,
    keywords: 3,
    heading: 3,
    description: 2,
    pageTitle: 1.5,
    text: 1
};
const MAX_PAGES = 6;
const MAX_SECTIONS_PER_PAGE = 2;
const BASE_SEARCH_OPTIONS = {
    boost: FIELD_BOOSTS,
    fuzzy: (term)=>term.length <= 3 ? false : 0.2,
    maxFuzzy: 2,
    prefix: (_term, index, terms)=>index === terms.length - 1 && _term.length >= 2,
    boostDocument: (_id, _term, storedFields)=>storedFields?.kind === 'page' ? 1.3 : 1
};
function createSearchEngine(index) {
    const docsById = new Map();
    const pagesByRoute = new Map();
    const featuredPages = [];
    for (const doc of index.docs){
        docsById.set(doc.id, doc);
        if (doc.kind === 'page') {
            pagesByRoute.set(doc.route, doc);
            if (doc.featured) {
                featuredPages.push(doc);
            }
        }
    }
    const miniSearch = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$minisearch$2f$dist$2f$es$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
        fields: [
            'title',
            'heading',
            'keywords',
            'description',
            'pageTitle',
            'text'
        ],
        storeFields: [
            'kind'
        ],
        extractField: (doc, fieldName)=>{
            const value = doc[fieldName];
            if (Array.isArray(value)) {
                return value.join(' ');
            }
            return typeof value === 'string' ? value : '';
        },
        tokenize: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$normalize$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rawTokens"],
        processTerm: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$normalize$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["processTerm"],
        searchOptions: BASE_SEARCH_OPTIONS
    });
    miniSearch.addAll(index.docs);
    return {
        miniSearch,
        docsById,
        pagesByRoute,
        featuredPages,
        compiledIntents: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$intents$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["compileIntents"])(index.intents)
    };
}
function toFeaturedResults(pages) {
    return pages.slice(0, MAX_PAGES).map((page)=>({
            id: page.id,
            route: page.route,
            url: page.url,
            title: page.title,
            description: page.description,
            category: page.category,
            featured: page.featured,
            bestMatch: false,
            score: 0,
            sections: []
        }));
}
function search(engine, rawQuery) {
    const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    // 1. Normalize. If empty, return featured pages.
    const featuredList = toFeaturedResults(engine.featuredPages);
    const normalizedQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$normalize$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalize"])(rawQuery);
    if (!normalizedQuery) {
        const endTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
        return {
            query: rawQuery,
            normalizedQuery: '',
            intentIds: [],
            pages: featuredList,
            featuredPages: featuredList,
            totalMatches: featuredList.length,
            latencyMs: Math.round((endTime - startTime) * 100) / 100,
            isEmptyQuery: true
        };
    }
    // 2. Detect intents (maximum 2).
    const matchedIntents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$intents$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["detectIntents"])(engine.compiledIntents, normalizedQuery);
    const intentIds = matchedIntents.map((intent)=>intent.id);
    // 3. Run the main search (AND first; if 0 results, repeat with OR).
    let mainHits = engine.miniSearch.search(normalizedQuery, {
        ...BASE_SEARCH_OPTIONS,
        combineWith: 'AND'
    });
    if (mainHits.length === 0) {
        mainHits = engine.miniSearch.search(normalizedQuery, {
            ...BASE_SEARCH_OPTIONS,
            combineWith: 'OR'
        });
    }
    // 4 & 5. Merge scores by doc id, adding 0.5x score from intent expand queries.
    const mergedScores = new Map();
    for (const hit of mainHits){
        const id = String(hit.id);
        mergedScores.set(id, (mergedScores.get(id) ?? 0) + hit.score);
    }
    for (const intent of matchedIntents){
        if (intent.expand.length === 0) {
            continue;
        }
        const expandHits = engine.miniSearch.search(intent.expand.join(' '), {
            ...BASE_SEARCH_OPTIONS,
            combineWith: 'OR'
        });
        for (const hit of expandHits){
            const id = String(hit.id);
            mergedScores.set(id, (mergedScores.get(id) ?? 0) + 0.5 * hit.score);
        }
    }
    // 6. Group by route. Page score = best hit. Keep top 6 pages, top 2 sections per page.
    const groupedByRoute = new Map();
    for (const [docId, score] of mergedScores.entries()){
        const doc = engine.docsById.get(docId);
        if (!doc) {
            continue;
        }
        const page = engine.pagesByRoute.get(doc.route);
        if (!page) {
            continue;
        }
        let bucket = groupedByRoute.get(doc.route);
        if (!bucket) {
            bucket = {
                page,
                bestScore: score,
                sections: new Map()
            };
            groupedByRoute.set(doc.route, bucket);
        } else if (score > bucket.bestScore) {
            bucket.bestScore = score;
        }
        if (doc.kind === 'section') {
            const existingSection = bucket.sections.get(doc.url);
            if (!existingSection || score > existingSection.score) {
                bucket.sections.set(doc.url, {
                    doc,
                    score
                });
            }
        }
    }
    const buildGroupedPage = (route, bestMatch)=>{
        const page = engine.pagesByRoute.get(route);
        if (!page) {
            return null;
        }
        const bucket = groupedByRoute.get(route);
        const sections = bucket ? Array.from(bucket.sections.values()).sort((a, b)=>b.score - a.score).slice(0, MAX_SECTIONS_PER_PAGE).map(({ doc, score })=>({
                id: doc.id,
                url: doc.url,
                heading: doc.heading,
                snippet: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$snippet$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildSnippet"])(doc.text, rawQuery),
                score
            })) : [];
        return {
            id: page.id,
            route: page.route,
            url: page.url,
            title: page.title,
            description: page.description,
            category: page.category,
            featured: page.featured,
            bestMatch,
            score: bucket?.bestScore ?? 0,
            sections
        };
    };
    // 7. Put pinned pages first (marked Best match), ahead of the rest; never repeat lower down.
    const pinnedRoutes = [];
    const seenRoutes = new Set();
    for (const intent of matchedIntents){
        for (const pinRoute of intent.pin){
            if (!seenRoutes.has(pinRoute) && engine.pagesByRoute.has(pinRoute)) {
                seenRoutes.add(pinRoute);
                pinnedRoutes.push(pinRoute);
            }
        }
    }
    const finalPages = [];
    for (const pinRoute of pinnedRoutes){
        const item = buildGroupedPage(pinRoute, true);
        if (item) {
            finalPages.push(item);
        }
    }
    const remainingSorted = Array.from(groupedByRoute.values()).filter((bucket)=>!seenRoutes.has(bucket.page.route)).sort((a, b)=>b.bestScore - a.bestScore);
    for (const bucket of remainingSorted){
        if (finalPages.length >= MAX_PAGES) {
            break;
        }
        const item = buildGroupedPage(bucket.page.route, false);
        if (item) {
            finalPages.push(item);
        }
    }
    const endTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const totalMatches = finalPages.reduce((sum, page)=>sum + 1 + page.sections.length, 0);
    // 8. Return structured response for the UI.
    return {
        query: rawQuery,
        normalizedQuery,
        intentIds,
        pages: finalPages,
        featuredPages: featuredList,
        totalMatches,
        latencyMs: Math.round((endTime - startTime) * 100) / 100,
        isEmptyQuery: false
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/search/intents.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "compileIntents",
    ()=>compileIntents,
    "detectIntents",
    ()=>detectIntents
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$normalize$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search/normalize.ts [app-client] (ecmascript)");
;
const MAX_MATCHED_INTENTS = 2;
function compileIntents(intents) {
    return intents.map((intent)=>({
            intent,
            stemmedPhrases: intent.phrases.map((phrase)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$normalize$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokenize"])(phrase)).filter((tokens)=>tokens.length > 0)
        }));
}
function hasContiguousSubarray(haystack, needle) {
    if (needle.length === 0 || needle.length > haystack.length) {
        return false;
    }
    for(let i = 0; i <= haystack.length - needle.length; i++){
        let matches = true;
        for(let j = 0; j < needle.length; j++){
            if (haystack[i + j] !== needle[j]) {
                matches = false;
                break;
            }
        }
        if (matches) {
            return true;
        }
    }
    return false;
}
function detectIntents(compiledIntents, normalizedQuery) {
    const queryTokens = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$normalize$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokenize"])(normalizedQuery);
    if (queryTokens.length === 0) {
        return [];
    }
    const matched = [];
    for (const compiled of compiledIntents){
        const hit = compiled.stemmedPhrases.some((phraseTokens)=>hasContiguousSubarray(queryTokens, phraseTokens));
        if (hit) {
            matched.push(compiled.intent);
            if (matched.length >= MAX_MATCHED_INTENTS) {
                break;
            }
        }
    }
    return matched;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/search/load-index.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "MissingIndexError",
    ()=>MissingIndexError,
    "loadSearchIndex",
    ()=>loadSearchIndex,
    "resetSearchIndexCache",
    ()=>resetSearchIndexCache
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search/engine.ts [app-client] (ecmascript)");
;
let cachedEnginePromise = null;
class MissingIndexError extends Error {
    constructor(message){
        super(message);
        this.name = 'MissingIndexError';
    }
}
function loadSearchIndex() {
    if (!cachedEnginePromise) {
        cachedEnginePromise = fetch('/search-index.json').then(async (response)=>{
            if (!response.ok) {
                if (response.status === 404) {
                    throw new MissingIndexError('Search index missing (404).');
                }
                throw new Error(`Failed to fetch search index (${response.status}).`);
            }
            const data = await response.json();
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSearchEngine"])(data);
        }).catch((error)=>{
            cachedEnginePromise = null;
            throw error;
        });
    }
    return cachedEnginePromise;
}
function resetSearchIndexCache() {
    cachedEnginePromise = null;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/search/normalize.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "cleanText",
    ()=>cleanText,
    "normalize",
    ()=>normalize,
    "processTerm",
    ()=>processTerm,
    "rawTokens",
    ()=>rawTokens,
    "tokenize",
    ()=>tokenize
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$stemmer$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/stemmer/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$stopwords$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search/stopwords.ts [app-client] (ecmascript)");
;
;
const MAX_QUERY_LENGTH = 80;
function cleanText(input) {
    return input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]+/g, ' ').replace(/\s+/g, ' ').trim();
}
function normalize(input) {
    const cleaned = cleanText(input);
    if (cleaned.length <= MAX_QUERY_LENGTH) {
        return cleaned;
    }
    return cleaned.slice(0, MAX_QUERY_LENGTH).trim();
}
function rawTokens(input) {
    const cleaned = cleanText(input);
    if (!cleaned) {
        return [];
    }
    return cleaned.split(' ');
}
function processTerm(term) {
    const cleaned = cleanText(term);
    if (!cleaned || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$stopwords$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STOP_WORDS"].has(cleaned)) {
        return false;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$stemmer$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stemmer"])(cleaned);
}
function tokenize(input) {
    const tokens = rawTokens(input);
    const stemmed = [];
    for (const token of tokens){
        const processed = processTerm(token);
        if (processed) {
            stemmed.push(processed);
        }
    }
    return stemmed;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/search/snippet.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "buildSnippet",
    ()=>buildSnippet
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$normalize$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search/normalize.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$stopwords$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search/stopwords.ts [app-client] (ecmascript)");
;
;
const CONTEXT_RADIUS = 70;
const FALLBACK_LENGTH = 140;
function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
function getQueryTerms(rawQuery) {
    const tokens = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$normalize$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rawTokens"])(rawQuery);
    const meaningful = tokens.filter((token)=>!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2f$stopwords$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STOP_WORDS"].has(token) && token.length >= 2);
    if (meaningful.length > 0) {
        return Array.from(new Set(meaningful));
    }
    return Array.from(new Set(tokens.filter((token)=>token.length > 0)));
}
function buildSnippet(text, rawQuery) {
    const cleanSource = text.replace(/\s+/g, ' ').trim();
    if (!cleanSource) {
        return [];
    }
    const terms = getQueryTerms(rawQuery);
    if (terms.length === 0) {
        const truncated = cleanSource.length > FALLBACK_LENGTH ? `${cleanSource.slice(0, FALLBACK_LENGTH).trimEnd()}...` : cleanSource;
        return [
            {
                text: truncated,
                matched: false
            }
        ];
    }
    const pattern = new RegExp(`\\b(${terms.map(escapeRegex).join('|')})[a-z0-9]*`, 'gi');
    const firstMatch = pattern.exec(cleanSource);
    if (!firstMatch) {
        const truncated = cleanSource.length > FALLBACK_LENGTH ? `${cleanSource.slice(0, FALLBACK_LENGTH).trimEnd()}...` : cleanSource;
        return [
            {
                text: truncated,
                matched: false
            }
        ];
    }
    const matchStart = firstMatch.index;
    const matchEnd = matchStart + firstMatch[0].length;
    let windowStart = Math.max(0, matchStart - CONTEXT_RADIUS);
    let windowEnd = Math.min(cleanSource.length, matchEnd + CONTEXT_RADIUS);
    if (windowStart > 0) {
        const spaceAfter = cleanSource.indexOf(' ', windowStart);
        if (spaceAfter !== -1 && spaceAfter < matchStart) {
            windowStart = spaceAfter + 1;
        }
    }
    if (windowEnd < cleanSource.length) {
        const spaceBefore = cleanSource.lastIndexOf(' ', windowEnd);
        if (spaceBefore > matchEnd) {
            windowEnd = spaceBefore;
        }
    }
    let windowText = cleanSource.slice(windowStart, windowEnd);
    if (windowStart > 0) {
        windowText = `...${windowText}`;
    }
    if (windowEnd < cleanSource.length) {
        windowText = `${windowText}...`;
    }
    const parts = [];
    const highlightRegex = new RegExp(`\\b(${terms.map(escapeRegex).join('|')})[a-z0-9]*`, 'gi');
    let cursor = 0;
    let match;
    while((match = highlightRegex.exec(windowText)) !== null){
        if (match.index > cursor) {
            parts.push({
                text: windowText.slice(cursor, match.index),
                matched: false
            });
        }
        parts.push({
            text: match[0],
            matched: true
        });
        cursor = match.index + match[0].length;
    }
    if (cursor < windowText.length) {
        parts.push({
            text: windowText.slice(cursor),
            matched: false
        });
    }
    return parts;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/search/stopwords.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "STOP_WORDS",
    ()=>STOP_WORDS
]);
const STOP_WORDS = new Set([
    'a',
    'an',
    'and',
    'are',
    'as',
    'at',
    'be',
    'been',
    'but',
    'by',
    'can',
    'for',
    'from',
    'how',
    'in',
    'into',
    'is',
    'it',
    'its',
    'of',
    'on',
    'or',
    'our',
    'that',
    'the',
    'their',
    'these',
    'this',
    'those',
    'to',
    'was',
    'we',
    'were',
    'what',
    'with',
    'you',
    'your'
]);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_03dliqj32dqk7._.js.map