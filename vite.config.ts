import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // No source maps in production — keeps bundle lean and avoids leaking source
    sourcemap: false,
    // Use esbuild (default) for minification — fast and produces smaller output than terser
    minify: "esbuild",
    // Warn when any individual chunk exceeds 600 kB
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // Content-hash all static assets so long-lived caching is safe
        assetFileNames: "assets/[name]-[hash][extname]",
        chunkFileNames: "assets/[name]-[hash].js",
        entryFileNames: "assets/[name]-[hash].js",
        // Manual chunk splitting: isolate the heaviest animation libraries
        // so the main app chunk stays lean and loads first
        manualChunks: {
          // React core
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          // Framer Motion — large; isolated so it can be cached independently
          "vendor-framer": ["framer-motion"],
          // GSAP + ScrollTrigger
          "vendor-gsap": ["gsap"],
          // Lenis smooth scroll
          "vendor-lenis": ["lenis"],
        },
      },
    },
  },
}));
