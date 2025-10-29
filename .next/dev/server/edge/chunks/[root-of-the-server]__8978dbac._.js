(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/[root-of-the-server]__8978dbac._.js",
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[project]/src/middleware.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Next.js Middleware
 * Handles route protection and authentication redirects
 *
 * Protected routes require authentication (have token cookie)
 * Auth routes redirect to dashboard if already authenticated
 */ __turbopack_context__.s([
    "config",
    ()=>config,
    "middleware",
    ()=>middleware
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$api$2f$server$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/api/server.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/server/web/exports/index.js [middleware-edge] (ecmascript)");
;
// Routes that require authentication
const protectedRoutes = [
    '/dashboard',
    '/settings',
    '/u/:username/settings'
];
// Routes that should redirect to dashboard if authenticated
const authRoutes = [
    '/login',
    '/register',
    '/auth'
];
// Routes that start with these prefixes and require auth
const protectedPrefixes = [
    '/dashboard/',
    '/settings/'
];
/**
 * Check if a path matches protected route patterns
 */ function isProtectedRoute(pathname) {
    // Check exact matches
    if (protectedRoutes.includes(pathname)) {
        return true;
    }
    // Check prefix matches
    return protectedPrefixes.some((prefix)=>pathname.startsWith(prefix));
}
/**
 * Check if a path is an auth route
 */ function isAuthRoute(pathname) {
    return authRoutes.some((route)=>pathname.startsWith(route));
}
function middleware(request) {
    const { pathname } = request.nextUrl;
    // Get the token cookie
    const token = request.cookies.get('token')?.value;
    const hasToken = !!token;
    // Check if accessing a protected route
    const isProtected = isProtectedRoute(pathname);
    const isAuth = isAuthRoute(pathname);
    // Redirect to home if accessing protected route without token
    if (isProtected && !hasToken) {
        const homeUrl = new URL('/', request.url);
        // Add a redirect query param to show login modal after redirect
        homeUrl.searchParams.set('redirect', 'auth');
        homeUrl.searchParams.set('from', pathname);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(homeUrl);
    }
    // Redirect to dashboard if accessing auth routes with token
    if (isAuth && hasToken) {
        const dashboardUrl = new URL('/dashboard', request.url);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(dashboardUrl);
    }
    // Allow the request to continue
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
}
const config = {
    matcher: [
        /*
     * Match all request paths except:
     * - api routes (API endpoints)
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico, other static files
     */ '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:jpg|jpeg|gif|png|svg|ico|webp)).*)'
    ]
};
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__8978dbac._.js.map