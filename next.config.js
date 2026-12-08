/** @type {import('next').NextConfig} */

const securityHeaders = [
    {
        key: "X-DNS-Prefetch-Control",
        value: "on",
    },
    {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
    },
    {
        key: "X-Frame-Options",
        value: "SAMEORIGIN",
    },
    {
        key: "X-Content-Type-Options",
        value: "nosniff",
    },
    {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
    },
    {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
    },
];

const nextConfig = {
    images: {
        qualities: [25, 50, 75, 100],
    },
    // /resume.pdf was the single-file resume before the en/fr split; keep the
    // shared URL alive so links already out in the wild land on the English one.
    async redirects() {
        return [
            {
                source: "/resume.pdf",
                destination: "/Achref_Gallaoui_Resume.pdf",
                permanent: true,
            },
            // Posts moved from numeric ids to slugs; the first post was /blogs/1.
            {
                source: "/:lng(en|fr)/blogs/1",
                destination: "/:lng/blogs/no-matter-the-stack-im-ready-for-it",
                permanent: true,
            },
        ];
    },
    async headers() {
        return [
            {
                source: "/(.*)",
                headers: securityHeaders,
            },
        ];
    },
};

export default nextConfig;
