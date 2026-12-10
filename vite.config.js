import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite 8 bundles with Rolldown, which only accepts the function form of
// manualChunks. This produces the same two vendor chunks as
// { three: ['three', '@react-three/fiber', '@react-three/drei'], gsap: ['gsap', '@gsap/react'] }.
const VENDOR_CHUNKS = {
  three: ["/node_modules/three/", "/node_modules/@react-three/fiber/", "/node_modules/@react-three/drei/"],
  gsap: ["/node_modules/gsap/", "/node_modules/@gsap/react/"],
};

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          const path = id.replaceAll("\\", "/");
          for (const [chunk, markers] of Object.entries(VENDOR_CHUNKS)) {
            if (markers.some((m) => path.includes(m))) return chunk;
          }
        },
      },
    },
  },
});
