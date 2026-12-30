import { defineConfig } from 'vite';
import solid from '@solidjs/vite-plugin';
import path from "path";
import { buildInfo } from "@mgcrea/vite-plugin-build-info";
// Kills production - need to do some more research. So disable for now.
//import pluginPurgeCss from "vite-plugin-purgecss-updated-v5";


export default defineConfig({
    resolve: {
        alias: {
            "~": path.resolve(import.meta.dirname, "src")
        }
    },
    // Turnkey client mode: no index.html and no mount file — the plugin generates
    // the entries around src/App.tsx (wrapped in src/Document.tsx) and `vite build`
    // prerenders the shell into a purely static dist/client.
    plugins: [
        solid({ start: true, diagnostics: false, ssr: false }),
        buildInfo(),
        //pluginPurgeCss(),
    ],
    server: {
        port: 3000,
        proxy: {
            '/api': {
                target: 'http://localhost:8000',
                changeOrigin: true,
            },
        }
    },
    build: {
        target: 'esnext',
        assetsInlineLimit: 0,
        cssMinify: 'lightningcss',
    },
    css: {
        // Don't add target list so that no css transile is done.
        transformer: 'lightningcss',
    },
});
