import type { NextConfig } from "next";

const repo = "tech-workshop-4";
const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
    output: "export",  // this line is only required if deploying to GitHub Pages!
    basePath: isProd ? `/${repo}` : "",
    assetPrefix: isProd ? `/${repo}` : "",
    images: {
        unoptimized: true,  // this line is only required if deploying to GitHub Pages!
        remotePatterns: [
            { protocol: "https", hostname: "images.unsplash.com" }
        ]
    }
};

export default nextConfig;
