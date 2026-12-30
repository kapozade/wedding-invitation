import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // relative URLs, so the build also works in a subfolder
  build: {
    assetsInlineLimit: 0 // keep every image as its own file
  }
});
