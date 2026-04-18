import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        order: resolve(__dirname, 'order.html'),
        letter: resolve(__dirname, 'letter.html'),
        appointment: resolve(__dirname, 'appointment-letter.html'),
        joining: resolve(__dirname, 'joining-letter.html'),
        ethicare: resolve(__dirname, 'ethicare-order.html'),
        mindwave: resolve(__dirname, 'mindwave-order.html'),
        vega: resolve(__dirname, 'vega-order.html'),
      },
    },
  },
});
