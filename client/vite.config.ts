import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // Redirige les requêtes /api vers votre serveur Express (qui tourne sur le port 3310 par défaut)
      "/api": {
        target: "http://localhost:3310",
        changeOrigin: true,
      },
      // Redirige les requêtes /4DCGI vers votre autre serveur
      "/4DCGI": {
        target: "http://192.168.100.3:8090",
        changeOrigin: true,
      },
    },
  },
});
