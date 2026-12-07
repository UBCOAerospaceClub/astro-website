// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    // Don't watch incoming/ (raw photos and videos waiting to be processed).
    server: { watch: { ignored: ["**/incoming/**"] } },
  },
  // site: "https://aerial-robotics-and-rocketry-club.github.io",
  site: "https://ubcoaerospace.ca",
  // base: "/astro-website",
});